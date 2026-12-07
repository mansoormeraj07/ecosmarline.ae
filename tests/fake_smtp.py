"""Tiny SMTP sink for tests: accepts one or more messages and appends them to a file."""
import socketserver, sys

OUT = sys.argv[2]

class H(socketserver.StreamRequestHandler):
    def w(self, s): self.wfile.write((s + "\r\n").encode())
    def handle(self):
        self.w("220 test ESMTP")
        data_mode, buf = False, []
        while True:
            line = self.rfile.readline()
            if not line: return
            s = line.decode(errors="replace").rstrip("\r\n")
            if data_mode:
                if s == ".":
                    data_mode = False
                    with open(OUT, "a") as f: f.write("\n".join(buf) + "\n=====END=====\n")
                    buf = []; self.w("250 queued")
                else: buf.append(s)
                continue
            cmd = s.upper()
            if cmd.startswith("EHLO"): self.wfile.write(b"250-test\r\n250 AUTH LOGIN PLAIN\r\n")
            elif cmd.startswith("AUTH LOGIN"): self.w("334 VXNlcm5hbWU6")
            elif cmd.startswith("MAIL") or cmd.startswith("RCPT"): self.w("250 ok")
            elif cmd == "DATA": data_mode = True; self.w("354 go")
            elif cmd == "QUIT": self.w("221 bye"); return
            elif len(buf) == 0 and s and not cmd.startswith(("MAIL", "RCPT")):
                # username / password lines after AUTH LOGIN
                self.w("334 UGFzc3dvcmQ6" if not getattr(self, "_u", False) else "235 ok"); self._u = True
            else: self.w("250 ok")

socketserver.TCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("127.0.0.1", int(sys.argv[1])), H) as srv:
    srv.serve_forever()
