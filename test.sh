#!/usr/bin/env bash
PKG=com.ustunersoftware.mardin; mkdir -p test-cikti
adb install -r cikti/deneme.apk || exit 1
adb shell svc wifi disable; adb shell svc data disable
adb shell settings put secure immersive_mode_confirmations confirmed
adb shell settings put global hide_error_dialogs 1; sleep 25
adb logcat -c; adb shell am start -n $PKG/.MainActivity
for i in $(seq 1 40); do sleep 5; adb logcat -d -s MardinOyun | grep -q MARDIN-HAZIR && break; done
adb shell dumpsys package com.google.android.webview | grep -m1 versionName
sleep 5; adb exec-out screencap -p > test-cikti/1-menu.png
S=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); echo "ekran $S"
adb exec-out screencap > /tmp/e.raw
B=$(python3 - <<'P'
import struct
d=open('/tmp/e.raw','rb').read();w,h=struct.unpack('<II',d[:8]);o=len(d)-w*h*4;X=[];Y=[]
for y in range(0,h,4):
    for x in range(0,w//2,4):
        r,g,b=d[o+(y*w+x)*4:o+(y*w+x)*4+3]
        if abs(r-211)<8 and abs(g-32)<10 and abs(b-46)<10: X.append(x);Y.append(y)
if X: X.sort();Y.sort();print(X[len(X)//2],Y[len(Y)//2])
P
)
echo "basla $B"; [ -n "$B" ] && adb shell input tap $B
sleep 45; adb exec-out screencap -p > test-cikti/2-oyun.png
adb shell input tap 1200 540; sleep 15; adb exec-out screencap -p > test-cikti/3-sahne.png
adb shell input keyevent KEYCODE_HOME; sleep 4; adb shell am start -n $PKG/.MainActivity; sleep 8; adb exec-out screencap -p > test-cikti/4-donus.png
adb shell input keyevent KEYCODE_BACK; sleep 4; adb exec-out screencap -p > test-cikti/5-geri.png
adb logcat -d > test-cikti/log.txt; adb logcat -d -s MardinOyun | cut -c1-220 | tail -30
grep -A12 "FATAL EXCEPTION" test-cikti/log.txt | head -30
adb shell pidof $PKG || { echo COKTU; exit 1; }
adb logcat -d -s MardinOyun | grep -q MARDIN-HAZIR || { echo "OYUN HAZIR OLMADI"; exit 1; }
adb logcat -d -s MardinOyun | grep -q MARDIN-BASLADI || { echo 'BASLA DOKUNUSU YOK'; exit 1; }
echo TEST-GECTI
