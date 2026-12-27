#!/usr/bin/env bash
# Runs on GitHub's Android phone. Usage: run.sh <flow name>
export PATH="$PATH:$HOME/.maestro/bin"
mkdir -p out && cd out
adb shell getprop ro.product.cpu.abilist
adb shell cmd location set-location-enabled true
adb shell svc wifi enable
adb shell settings put global hide_error_dialogs 1
adb install -g ../app.apk
echo "BEFORE"; adb shell dumpsys package com.atik806.eviltwindetector | grep -E "versionCode|versionName|firstInstallTime|lastUpdateTime|primaryCpuAbi"
adb logcat -c
(adb shell screenrecord --time-limit 170 --bit-rate 4000000 /sdcard/test.mp4) &
maestro test --debug-output debug ../phone-test/$1.yml
result=$?
# The phone in the cloud hears only one router. Change what the app knows, so that router looks new, then fake.
if [ "$1" = scan ] && [ $result = 0 ]; then
  adb root; adb wait-for-device; sleep 3
  python3 ../phone-test/known-as.py same && maestro test --debug-output debug2 ../phone-test/new-router.yml
  yellow=$?
  # Android allows 4 scans every 2 minutes.
  sleep 125
  python3 ../phone-test/known-as.py other && maestro test --debug-output debug3 ../phone-test/bad.yml
  red=$?
  echo "yellow test: $yellow, red test: $red"
  [ $yellow = 0 ] && [ $red = 0 ]; result=$?
fi
sleep 10; echo "AFTER"; adb shell dumpsys package com.atik806.eviltwindetector | grep -E "versionCode|versionName|firstInstallTime|lastUpdateTime|primaryCpuAbi"
mkdir -p screens; find . ~/.maestro/tests ../ -name '[0-9u]*-*.png' -not -path './screens/*' -exec cp {} screens/ \; 2>/dev/null
adb exec-out screencap -p > last-screen.png
adb shell pkill -INT screenrecord; sleep 3
adb pull /sdcard/test.mp4 . || true
adb logcat -d > logcat.txt
grep -E "ReactNativeJS|EXGL|FATAL|AndroidRuntime|SoLoader|eviltwin" logcat.txt | tail -60
exit $result
