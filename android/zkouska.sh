#!/usr/bin/env bash
# Nainstaluje APK do emulátoru, počká na načtení hry a uloží snímek.
set -e
adb install -r vystup/*.apk
adb logcat -c
adb shell am start -n cz.krovak1.zahrada/.Hra --ez test true
for _ in $(seq 260); do
  adb logcat -d -s zahrada:* AndroidRuntime:E > android.txt
  grep -q "VYSLEDEK\|KONEC VYKR\|FATAL" android.txt && break
  sleep 5
done
sleep 6
adb exec-out screencap -p > android.png
tail -20 android.txt
adb shell dumpsys package com.google.android.webview | grep versionName | head -1 || true
grep -q VYSLEDEK android.txt
