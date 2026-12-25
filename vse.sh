#!/usr/bin/env bash
# Všechno jedním příkazem.
#   ./vse.sh          nahraje změny na GitHub
#   ./vse.sh 1.0.1    nahraje změny a vydá verzi: GitHub sestaví deb, rpm i exe a dá je do Releases
set -euo pipefail
cd "$(dirname "$0")"
REPO=https://github.com/krovak1/zahrada.git
VERZE="${1:-}"
command -v git >/dev/null || { echo "Chybí git. Fedora: sudo dnf install git"; exit 1; }
if [ ! -d .git ]; then
  # složka ze zipu: napojit na historii v repozitáři a soubory nechat, jak jsou
  git init -q -b main
  git remote add origin "$REPO"
  if git fetch -q origin main 2>/dev/null; then git reset -q --mixed origin/main; git branch -q -u origin/main; fi
fi
if [ -n "$VERZE" ]; then
  [[ "$VERZE" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Verze musí vypadat jako 1.0.1"; exit 1; }
  sed -i -E "0,/\"version\": \"[^\"]+\"/s//\"version\": \"$VERZE\"/" electron/package.json
fi
git add -A
if git diff --cached --quiet; then echo "Žádné změny"; else git commit -q -m "${VERZE:+Verze $VERZE, }úpravy $(date +%Y-%m-%d)"; fi
git push -u origin main
if [ -n "$VERZE" ]; then
  git tag "v$VERZE"
  git push origin "v$VERZE"
  echo "Balíčky budou za několik minut na https://github.com/krovak1/zahrada/releases"
else
  echo "Nahráno: https://github.com/krovak1/zahrada"
fi
