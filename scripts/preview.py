"""Local preview limited to the invitation and its public assets, also under /adrian/."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from socketserver import TCPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import mimetypes

ROOT = Path(__file__).resolve().parents[1]

class LocalServer(ThreadingHTTPServer):
    def server_bind(self):
        # The preview only uses loopback; avoid slow reverse DNS on Windows.
        TCPServer.server_bind(self)
        self.server_name = 'localhost'
        self.server_port = self.server_address[1]

class InvitationHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if path.startswith('/adrian/'):
            path = path[len('/adrian'):]
        if path == '/adrian':
            self.send_response(302)
            self.send_header('Location', '/adrian/')
            self.end_headers()
            return
        if path in ('/', '/index.html'):
            target = ROOT / 'index.html'
        elif path.startswith('/assets/'):
            target = (ROOT / path.lstrip('/')).resolve()
            if not target.is_relative_to(ROOT / 'assets'):
                self.send_error(404)
                return
        else:
            self.send_error(404)
            return
        if not target.is_file():
            self.send_error(404)
            return
        content = target.read_bytes()
        content_type = mimetypes.guess_type(target.name)[0] or 'application/octet-stream'
        self.send_response(200)
        self.send_header('Content-Type', content_type + ('; charset=utf-8' if content_type.startswith('text/') else ''))
        self.send_header('Content-Length', str(len(content)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        self.wfile.write(content)

if __name__ == '__main__':
    server = LocalServer(('127.0.0.1', 4173), InvitationHandler)
    print('Invitation preview: http://127.0.0.1:4173/adrian/', flush=True)
    server.serve_forever()
