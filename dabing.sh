#!/usr/bin/env bash
# Namluví hru českými hlasy Edge TTS (Antonín, Vlasta). Potřebuje internet a Python 3.
set -e
cd "$(dirname "$0")"
command -v python3 >/dev/null || { echo "Chybí Python: sudo dnf install python3"; exit 1; }
P="${XDG_CACHE_HOME:-$HOME/.cache}/zahrada-dabing"
[ -x "$P/bin/python" ] || python3 -m venv "$P"
"$P/bin/python" -m pip install -q --upgrade edge-tts
exec "$P/bin/python" nastroje/dabing.py
