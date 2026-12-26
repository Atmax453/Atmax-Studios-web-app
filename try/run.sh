set -x
O=try/out$1; rm -rf $O; mkdir -p $O; P=com.atmaxstudios.dropin.test
$(ls -d $ANDROID_HOME/build-tools/*/ | sort -V | tail -1)apksigner verify --verbose --print-certs apk/Dropin-test.apk > $O/apksigner.txt 2>&1
adb install apk/Dropin-test.apk > $O/install.txt 2>&1
for p in ACCESS_FINE_LOCATION ACCESS_COARSE_LOCATION POST_NOTIFICATIONS CAMERA RECORD_AUDIO; do adb shell pm grant $P android.permission.$p || true; done
sleep 90; adb shell input keyevent 3; sleep 3; adb emu geo fix -0.625618 5.346752; adb logcat -c
S() { adb exec-out screencap -p > $O/$1.png; }
adb shell am start -W -n $P/com.atmaxstudios.dropin.MainActivity > $O/start.txt; sleep 2; S 0-splash; sleep 18; S 1-home; adb shell uptime > $O/load.txt; adb shell dumpsys package com.google.android.webview | grep -m1 versionName >> $O/load.txt
adb shell uiautomator dump /sdcard/u.xml && adb pull /sdcard/u.xml $O/home.xml
T() { adb shell uiautomator dump /sdcard/u.xml >/dev/null; adb pull /sdcard/u.xml u.xml >/dev/null; python3 - "$1" <<'PY' | xargs -r adb shell input tap
import re,sys
s=open('u.xml').read()
for n in re.findall(r'<node [^>]*>',s):
    t=re.search(r' text="([^"]*)"',n).group(1)+'|'+re.search(r'content-desc="([^"]*)"',n).group(1)
    if sys.argv[1] in t:
        a,b,c,d=map(int,re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',n).groups())
        if c>a and d>b: print((a+c)//2,(b+d)//2); break
PY
}
T "Where is the package"; sleep 4; S 2-search
adb shell input text "Winneba%smarket"; sleep 6; S 3-typed
adb shell input keyevent 4; sleep 2; adb shell input keyevent 4; sleep 3; S 4-back
adb shell am start -W -n $P/com.atmaxstudios.dropin.MainActivity; sleep 3
sleep 5; T "Account"; sleep 3; adb shell input tap 887 2196; sleep 4; S 5-account; T "Light"; sleep 3; S 5b-light; T "Drive with us"; sleep 6; S 6-driver
T "Continue with Google"; sleep 12; S 7-google; adb shell dumpsys activity activities | grep -m1 topResumed > $O/google.txt
adb shell am start -W -a android.intent.action.VIEW -c android.intent.category.BROWSABLE -d "com.atmaxstudios.dropin://auth?error=access_denied" >> $O/google.txt; sleep 5; S 8-return
adb shell am start -W -a android.intent.action.VIEW -d "com.atmaxstudios.dropin://auth?code=wrong" >> $O/google.txt; sleep 5; S 9-wrong
adb shell am force-stop $P; adb shell pm clear $P; for p in ACCESS_FINE_LOCATION ACCESS_COARSE_LOCATION POST_NOTIFICATIONS; do adb shell pm grant $P android.permission.$p; done
adb shell svc wifi disable; adb shell svc data disable; sleep 5; adb shell am start -W -n $P/com.atmaxstudios.dropin.MainActivity; sleep 12; S a-nonet; adb shell svc wifi enable; adb shell svc data enable; sleep 25; S b-back
adb shell am force-stop $P; adb shell svc wifi disable; adb shell svc data disable; sleep 5; adb shell am start -W -n $P/com.atmaxstudios.dropin.MainActivity; sleep 12; S c-nonet-again; adb shell svc wifi enable; adb shell svc data enable; sleep 5
adb logcat -d | grep -iE "ANR|CPU usage|TOTAL|Capacitor|chromium|AndroidRuntime|FATAL|$P" | tail -300 > $O/log.txt
true
sha256sum apk/Dropin-test.apk > $O/file.txt; true
# old phones 1
# old phones 2
