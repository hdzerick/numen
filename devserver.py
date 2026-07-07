# Servidor de desarrollo con no-cache, para que el navegador siempre reciba
# la última versión de los módulos JS/CSS durante la construcción.
# En producción (GitHub Pages) el cacheo lo maneja el service worker.
import os
import sys
from functools import partial
from http.server import HTTPServer, SimpleHTTPRequestHandler

HERE = os.path.dirname(os.path.abspath(__file__))

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8341
    handler = partial(NoCacheHandler, directory=HERE)
    HTTPServer(('0.0.0.0', port), handler).serve_forever()
