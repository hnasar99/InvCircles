"""Serve the local Circa visual prototype."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).parent / "web"))
    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    print(f"Circa demo: http://127.0.0.1:{args.port}", flush=True)
    server.serve_forever()
