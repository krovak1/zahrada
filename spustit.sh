#!/usr/bin/env bash
# Spustí lokální server a otevře prohlídku v prohlížeči. Ukončení: Ctrl+C
cd "$(dirname "$0")" || exit 1
PORT="${1:-8123}"
command -v python3 >/dev/null || { echo "Chybí python3. Fedora: sudo dnf install python3"; exit 1; }
while python3 -c "import socket,sys;s=socket.socket();sys.exit(0 if s.connect_ex(('127.0.0.1',$PORT))==0 else 1)"; do PORT=$((PORT+1)); done
echo "Dům na louce: http://127.0.0.1:$PORT/   (Ctrl+C ukončí)"
( sleep 1; xdg-open "http://127.0.0.1:$PORT/" >/dev/null 2>&1 || true ) &
exec python3 -m http.server "$PORT" --bind 127.0.0.1
