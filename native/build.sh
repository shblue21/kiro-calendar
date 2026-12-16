#!/bin/bash
set -euo pipefail
[[ $(/usr/bin/uname -s) == Darwin ]] || exit 0
export PATH=/usr/bin:/bin:/usr/sbin:/sbin
unset CDPATH
umask 077

fail() { echo "Crew Calendar: $*" >&2; exit 1; }
skip() { echo "Crew Calendar: $*. Skipping the Apple Calendar build."; exit 0; }
[[ $(sw_vers -productVersion | cut -d. -f1) -ge 14 ]] || skip "Requires macOS 14 or later"

xcode-select -p >/dev/null 2>&1 || skip "Developer tools missing"
xcrun --find swiftc >/dev/null 2>&1 || skip "Swift compiler missing"
sdk=$(xcrun --sdk macosx --show-sdk-path 2>/dev/null) || skip "macOS SDK missing"
sdk_version=$(xcrun --sdk macosx --show-sdk-version 2>/dev/null) || skip "Unknown macOS SDK"
[[ -d "$sdk" && ${sdk_version%%.*} -ge 14 ]] || skip "Requires macOS SDK 14 or later"

[[ ! -L "$0" && ! -L "$(dirname "$0")" ]] || fail "Unexpected native link."
cd -P "$(dirname "$0")"
for file in Info.plist CrewCalendarBridge.swift; do
    [[ -f "$file" && ! -L "$file" ]] || fail "Invalid input: $file"
done
bundle="Crew Calendar Bridge.app"
bundle_id=dev.crew-calendar.eventkit
binary=Contents/MacOS/CrewCalendarBridge
arch=$(uname -m)
if [[ -e "$bundle" || -L "$bundle" ]]; then
    [[ -d "$bundle" && ! -L "$bundle" && ! -L "$bundle/$binary" ]] || fail "Invalid helper path."
    # A damaged plist can still be repaired if the executable identifies our helper.
    if existing=$(plutil -extract CFBundleIdentifier raw "$bundle/Contents/Info.plist" 2>/dev/null); then
        [[ "$existing" == "$bundle_id" ]] || fail "Unexpected bundle identifier."
    else
        codesign -dv "$bundle/$binary" 2>&1 | grep -Fxq "Identifier=$bundle_id" ||
            fail "Unrecognized helper. Reinstall from a clean package."
    fi
fi

build_dir=$(mktemp -d "$PWD/.crew-build.XXXXXXXX")
module_cache=""
cleanup() {
    if [[ -d "$build_dir/previous" && ! -e "$bundle" ]]; then
        mv "$build_dir/previous" "$bundle" || return 1
    fi
    rm -rf -- "$build_dir"
    if [[ -n "$module_cache" ]]; then rm -rf -- "$module_cache"; fi
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

module_cache=$(mktemp -d -t crew-swift)
staged="$build_dir/$bundle"
mkdir -p "$staged/Contents/MacOS"
cp Info.plist "$staged/Contents/"
xcrun swiftc -parse-as-library -swift-version 5 -O -target "$arch-apple-macosx14.0" \
    -sdk "$sdk" -module-cache-path "$module_cache" -framework AppKit -framework EventKit \
    CrewCalendarBridge.swift -o "$staged/$binary"
codesign --force --sign - --identifier "$bundle_id" "$staged"
codesign --verify --strict --architecture "$arch" "$staged"

# Only replace a working helper after the new build passes verification.
if [[ -d "$bundle" ]]; then mv "$bundle" "$build_dir/previous"; fi
mv "$staged" .
echo "Crew Calendar: built the Apple Calendar helper for $arch."
