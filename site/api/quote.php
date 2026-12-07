<?php
/**
 * Quotation / enquiry endpoint.
 *  GET  /api/quote.php?token=1  -> {"token": "..."} (CSRF token bound to the session)
 *  POST /api/quote.php          -> validates, rate-limits, emails the enquiry, stores a backup copy.
 *
 * Private settings (SMTP password etc.) are read from a config file OUTSIDE the web root.
 * See deploy/config.example.php. Nothing secret lives in this repository.
 */
declare(strict_types=1);

require __DIR__ . '/_lib/SmtpMailer.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function load_config(): array
{
    $candidates = array_filter([
        getenv('ESL_CONFIG') ?: null,
        isset($_SERVER['DOCUMENT_ROOT']) ? dirname(rtrim((string) $_SERVER['DOCUMENT_ROOT'], '/')) . '/.ecosmartline/config.php' : null,
        dirname(__DIR__, 2) . '/.ecosmartline/config.php',
    ]);
    foreach ($candidates as $path) {
        if (is_file($path) && is_readable($path)) {
            $cfg = require $path;
            if (is_array($cfg)) {
                return $cfg;
            }
        }
    }
    return [];
}

$config = load_config();
$recipients = $config['to'] ?? ['info@ecopergola.ae', 'info@ecosmartline.com'];
$storage = rtrim($config['storage'] ?? sys_get_temp_dir() . '/ecosmartline', '/');
if (!is_dir($storage)) {
    @mkdir($storage, 0700, true);
}

// ---------- session for CSRF ----------
session_name('esl_sid');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/api/',
    'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https'),
    'httponly' => true,
    'samesite' => 'Strict',
]);
session_start();

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    if (!isset($_GET['token'])) {
        respond(405, ['ok' => false, 'message' => 'Method not allowed']);
    }
    if (empty($_SESSION['csrf']) || empty($_SESSION['csrf_t']) || $_SESSION['csrf_t'] < time() - 7200) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
        $_SESSION['csrf_t'] = time();
    }
    respond(200, ['token' => $_SESSION['csrf']]);
}

if ($method !== 'POST') {
    header('Allow: GET, POST');
    respond(405, ['ok' => false, 'message' => 'Method not allowed']);
}

// ---------- same-origin check ----------
$host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '');
if ($origin !== '') {
    $oHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $allowed = array_map('strtolower', $config['allowed_hosts'] ?? [$host, 'ecosmartline.ae', 'www.ecosmartline.ae']);
    if ($oHost === '' || !in_array($oHost, $allowed, true)) {
        respond(403, ['ok' => false, 'message' => 'This form can only be sent from our website.']);
    }
}

// ---------- CSRF ----------
$token = (string) ($_POST['csrf'] ?? '');
if ($token === '' || empty($_SESSION['csrf']) || !hash_equals((string) $_SESSION['csrf'], $token)) {
    respond(403, ['ok' => false, 'message' => 'Your session expired. Please reload the page and try again.']);
}

// ---------- spam traps ----------
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    // Honeypot filled: pretend success, send nothing.
    respond(200, ['ok' => true]);
}
$ts = (int) ($_POST['ts'] ?? 0);
if ($ts > 0 && time() - $ts < 3) {
    respond(200, ['ok' => true]); // submitted faster than a human could
}

// ---------- rate limit: 5 per IP per hour ----------
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
$rlFile = $storage . '/ratelimit.json';
$now = time();
$rl = [];
$fh = @fopen($rlFile, 'c+');
if ($fh) {
    flock($fh, LOCK_EX);
    $rl = json_decode((string) stream_get_contents($fh), true) ?: [];
    $key = hash('sha256', $ip);
    $rl = array_filter(array_map(fn($list) => array_values(array_filter((array) $list, fn($t) => $t > $now - 3600)), $rl));
    if (count($rl[$key] ?? []) >= 5) {
        flock($fh, LOCK_UN);
        fclose($fh);
        respond(429, ['ok' => false, 'message' => 'Too many enquiries from this connection. Please message us on WhatsApp instead.']);
    }
    $rl[$key][] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($rl));
    flock($fh, LOCK_UN);
    fclose($fh);
}

// ---------- validation ----------
$clean = static function (string $k, int $max): string {
    $v = (string) ($_POST[$k] ?? '');
    $v = str_replace("\0", '', $v);
    $v = preg_replace('/[^\P{C}\n\t]/u', '', $v) ?? '';   // strip control chars except newline/tab
    $v = trim($v);
    return mb_substr($v, 0, $max);
};
$data = [
    'name' => $clean('name', 100),
    'email' => $clean('email', 150),
    'phone' => $clean('phone', 25),
    'service' => $clean('service', 80),
    'location' => $clean('location', 40),
    'message' => $clean('message', 3000),
    'page' => $clean('page', 200),
];
$services = ['Bioclimatic / louvred pergola', 'Fixed aluminium pergola', 'Glass-roof pergola or canopy', 'Glass room / enclosure', 'Sliding or folding glass walls', 'Not sure yet – need advice'];
$emirates = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];
$errors = [];
if (mb_strlen($data['name']) < 2 || preg_match('/[<>]|https?:/i', $data['name'])) $errors['name'] = 'Please enter your name.';
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Please enter a valid email address.';
if (!preg_match('/^[+0-9 ()-]{7,25}$/', $data['phone'])) $errors['phone'] = 'Please enter a valid phone number.';
if (!in_array($data['service'], $services, true)) $errors['service'] = 'Please choose a service.';
if (!in_array($data['location'], $emirates, true)) $errors['location'] = 'Please choose your emirate.';
if (preg_match_all('#https?://#i', $data['message']) > 2) $errors['message'] = 'Please remove the links from your message.';
if ($errors) {
    respond(422, ['ok' => false, 'message' => 'Please check the highlighted fields.', 'errors' => $errors]);
}

// ---------- compose ----------
$tz = new DateTimeZone('Asia/Dubai');
$stamp = (new DateTimeImmutable('now', $tz))->format('Y-m-d H:i:s') . ' (UAE time)';
$e = static fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$rows = [
    'Name' => $data['name'],
    'Email' => $data['email'],
    'Phone' => $data['phone'],
    'Service' => $data['service'],
    'Location' => $data['location'],
    'Message' => $data['message'] !== '' ? $data['message'] : '(none)',
    'Submitted' => $stamp,
    'Page' => $data['page'],
    'IP' => $ip,
];
$subject = 'New enquiry: ' . $data['service'] . ' – ' . $data['name'] . ' (' . $data['location'] . ')';
$text = "New enquiry from ecosmartline.ae\n\n";
foreach ($rows as $k => $v) {
    $text .= str_pad($k . ':', 11) . $v . "\n";
}
$waDigits = preg_replace('/\D/', '', $data['phone']);
$html = '<div style="font-family:Arial,sans-serif;font-size:15px;color:#1c1f1e"><h2 style="font-weight:normal">New enquiry from ecosmartline.ae</h2><table cellpadding="8" style="border-collapse:collapse">';
foreach ($rows as $k => $v) {
    $html .= '<tr><th align="left" style="border-bottom:1px solid #ddd;vertical-align:top">' . $e($k) . '</th><td style="border-bottom:1px solid #ddd">' . nl2br($e($v)) . '</td></tr>';
}
$html .= '</table><p><a href="mailto:' . $e($data['email']) . '">Reply by email</a> · <a href="https://wa.me/' . $e($waDigits) . '">Open WhatsApp chat</a></p></div>';

// ---------- store a backup copy (outside web root) ----------
@file_put_contents($storage . '/enquiries-' . date('Y-m') . '.jsonl', json_encode(['at' => $stamp] + $data + ['ip' => $ip], JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
@chmod($storage . '/enquiries-' . date('Y-m') . '.jsonl', 0600);

// ---------- send ----------
$smtp = $config['smtp'] ?? [];
$fromEmail = $smtp['from'] ?? ('no-reply@' . preg_replace('/^www\./', '', $host ?: 'ecosmartline.ae'));
$fromName = $smtp['from_name'] ?? 'Eco Smart Line Website';
try {
    if (!empty($smtp['host'])) {
        $mailer = new SmtpMailer((string) $smtp['host'], (int) ($smtp['port'] ?? 465), (string) ($smtp['secure'] ?? 'ssl'), (string) ($smtp['user'] ?? ''), (string) ($smtp['pass'] ?? ''));
        $mailer->send($fromEmail, $fromName, $recipients, $subject, $text, $html, $data['email'], $data['name']);
    } else {
        // Fallback: local sendmail. Works on most cPanel servers but deliverability is lower than authenticated SMTP.
        $boundary = 'b' . bin2hex(random_bytes(8));
        $headers = "From: $fromName <$fromEmail>\r\nReply-To: " . $data['email'] . "\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"$boundary\"";
        $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n$text\r\n--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n$html\r\n--$boundary--";
        if (!mail(implode(',', $recipients), '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $fromEmail)) {
            throw new RuntimeException('mail() returned false');
        }
    }
} catch (Throwable $ex) {
    @file_put_contents($storage . '/mail-errors.log', date('c') . ' ' . $ex->getMessage() . "\n", FILE_APPEND | LOCK_EX);
    respond(502, ['ok' => false, 'message' => 'Sorry, we could not send your enquiry right now.']);
}

// One token per successful submission.
unset($_SESSION['csrf'], $_SESSION['csrf_t']);
respond(200, ['ok' => true]);
