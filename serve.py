import socketserver, http.server, os

PORT = 3456
DIR = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIR, **kwargs)
    def log_message(self, *a): pass

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    httpd.serve_forever()
