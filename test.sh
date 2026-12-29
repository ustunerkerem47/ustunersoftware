#!/usr/bin/env bash
PKG=com.ustunersoftware.mardin; mkdir -p test-cikti
adb install -r cikti/deneme.apk || exit 1
adb shell svc wifi disable; adb shell svc data disable
adb logcat -c; adb shell am start -n $PKG/.MainActivity
for i in $(seq 1 40); do sleep 5; adb logcat -d -s MardinOyun | grep -q MARDIN-HAZIR && break; done
adb shell dumpsys package com.google.android.webview | grep -m1 versionName
sleep 5; adb exec-out screencap -p > test-cikti/1-menu.png
S=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); echo "ekran $S"
adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb pull /sdcard/u.xml test-cikti/ >/dev/null
B=$(python3 - <<'P'
import re
s=open('test-cikti/u.xml').read();m=re.search(r'text="Başla"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',s)
if m: a=list(map(int,m.groups()));print((a[0]+a[2])//2,(a[1]+a[3])//2)
P
)
echo "basla $B"; [ -n "$B" ] && adb shell input tap $B
sleep 45; adb exec-out screencap -p > test-cikti/2-oyun.png
adb shell input tap 1200 540; sleep 15; adb exec-out screencap -p > test-cikti/3-sahne.png
adb shell input keyevent KEYCODE_HOME; sleep 4; adb shell am start -n $PKG/.MainActivity; sleep 8; adb exec-out screencap -p > test-cikti/4-donus.png
adb logcat -d > test-cikti/log.txt; adb logcat -d -s MardinOyun | cut -c1-220 | tail -30
grep -A12 "FATAL EXCEPTION" test-cikti/log.txt | head -30
adb shell pidof $PKG || { echo COKTU; exit 1; }
adb logcat -d -s MardinOyun | grep -q MARDIN-HAZIR || { echo "OYUN HAZIR OLMADI"; exit 1; }
echo TEST-GECTI
