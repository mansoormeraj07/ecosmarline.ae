<?php
/**
 * Minimal, dependency-free SMTP client (implicit TLS on 465, STARTTLS on 587, AUTH LOGIN/PLAIN).
 * Used for enquiry notifications only. Credentials come from the private config file.
 */
declare(strict_types=1);

final class SmtpMailer
{
    /** @var resource|null */
    private $sock = null;
    private $log = [];

    private $host; private $port; private $secure; private $user; private $pass; private $timeout;

    public function __construct(string $host, int $port, string $secure, string $user, string $pass, int $timeout = 20)
    {
        // $secure: 'ssl' (implicit TLS, usually 465) | 'tls' (STARTTLS, usually 587) | 'none'
        $this->host = $host; $this->port = $port; $this->secure = $secure;
        $this->user = $user; $this->pass = $pass; $this->timeout = $timeout;
    }

    public function lastLog(): array { return $this->log; }

    /**
     * @param string[] $to
     */
    public function send(string $fromEmail, string $fromName, array $to, string $subject, string $text, string $html, ?string $replyTo = null, ?string $replyName = null): void
    {
        $remote = ($this->secure === 'ssl' ? 'ssl://' : 'tcp://') . $this->host . ':' . $this->port;
        $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'SNI_enabled' => true, 'peer_name' => $this->host]]);
        $errno = 0; $errstr = '';
        $this->sock = @stream_socket_client($remote, $errno, $errstr, $this->timeout, STREAM_CLIENT_CONNECT, $ctx);
        if (!$this->sock) {
            throw new RuntimeException("SMTP connect failed: $errstr ($errno)");
        }
        stream_set_timeout($this->sock, $this->timeout);
        $this->expect(220);
        $ehloHost = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
        $this->cmd("EHLO $ehloHost", 250);
        if ($this->secure === 'tls') {
            $this->cmd('STARTTLS', 220);
            if (!stream_socket_enable_crypto($this->sock, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
                throw new RuntimeException('STARTTLS negotiation failed');
            }
            $this->cmd("EHLO $ehloHost", 250);
        }
        if ($this->user !== '') {
            $this->cmd('AUTH LOGIN', 334);
            $this->cmd(base64_encode($this->user), 334, true);
            $this->cmd(base64_encode($this->pass), 235, true);
        }
        $this->cmd('MAIL FROM:<' . self::addr($fromEmail) . '>', 250);
        foreach ($to as $rcpt) {
            $this->cmd('RCPT TO:<' . self::addr($rcpt) . '>', [250, 251]);
        }
        $this->cmd('DATA', 354);

        $boundary = 'b' . bin2hex(random_bytes(12));
        $domain = substr(strrchr($fromEmail, '@') ?: '@localhost', 1);
        $headers = [
            'Date: ' . date('r'),
            'From: ' . self::mailbox($fromEmail, $fromName),
            'To: ' . implode(', ', array_map([self::class, 'addr'], $to)),
            'Subject: ' . self::encodeHeader($subject),
            'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . $domain . '>',
            'MIME-Version: 1.0',
            'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
            'X-Mailer: EcoSmartLine-Web',
        ];
        if ($replyTo) {
            $headers[] = 'Reply-To: ' . self::mailbox($replyTo, $replyName ?? '');
        }
        $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($text))
            . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($html))
            . "--$boundary--\r\n";
        $data = implode("\r\n", $headers) . "\r\n\r\n" . $body;
        // Dot-stuffing.
        $data = preg_replace('/^\./m', '..', $data);
        fwrite($this->sock, $data . "\r\n.\r\n");
        $this->expect(250);
        $this->cmd('QUIT', 221);
        fclose($this->sock);
        $this->sock = null;
    }

    public static function addr(string $email): string
    {
        $email = trim($email);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new InvalidArgumentException('Invalid email address');
        }
        return $email;
    }

    private static function mailbox(string $email, string $name): string
    {
        $name = trim(preg_replace('/[\r\n"]+/', ' ', $name));
        return $name === '' ? self::addr($email) : self::encodeHeader($name) . ' <' . self::addr($email) . '>';
    }

    private static function encodeHeader(string $s): string
    {
        $s = preg_replace('/[\r\n]+/', ' ', $s);
        return preg_match('/[^\x20-\x7E]/', $s) ? '=?UTF-8?B?' . base64_encode($s) . '?=' : $s;
    }

    /** @param int|int[] $codes */
    private function cmd(string $line, $codes, bool $secret = false): string
    {
        fwrite($this->sock, $line . "\r\n");
        $this->log[] = 'C: ' . ($secret ? '[hidden]' : $line);
        return $this->expect($codes);
    }

    /** @param int|int[] $codes */
    private function expect($codes): string
    {
        $codes = (array) $codes;
        $resp = '';
        while (($line = fgets($this->sock, 1024)) !== false) {
            $resp .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        $this->log[] = 'S: ' . trim($resp);
        $code = (int) substr($resp, 0, 3);
        if (!in_array($code, $codes, true)) {
            throw new RuntimeException('SMTP unexpected response: ' . trim($resp));
        }
        return $resp;
    }
}
