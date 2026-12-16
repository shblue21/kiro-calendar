# Apple Calendar on macOS

Crew Calendar works without a native executable. The optional Apple Calendar connection uses EventKit to read calendars and AppKit to confirm each save on the Mac running Crew.

## Install or update

Starting with v0.1.3 the deployment tag contains [Swift source](native/CrewCalendarBridge.swift), [the build script](native/build.sh) and an Info.plist generated from [this template](native/Info.plist.in). There is no prebuilt helper. The registry runs `/bin/bash native/build.sh` during installation and updates. The script exits on Linux. On macOS older than 14 or without a usable Swift compiler and SDK, installation continues with Crew events and MCP only.

For Apple Calendar, install Xcode Command Line Tools on the Mac running Crew before installing the app. You can use `xcode-select --install` or an existing Xcode installation. The hook never installs tools or downloads dependencies. The first calendar access request appears when you connect in Calendar settings.

Local folder installs skip the hook. Run `npm run package` followed by `npm run build:native` in the source checkout before installing the resulting folder. To add the helper to an existing install after setting up developer tools, finish any pending save and run:

```sh
cd "${KIROCREW_HOME:-$HOME/.kiro/crew}/apps/crew-calendar" && /bin/bash native/build.sh
```

Refresh connections in Calendar settings. If you see a compiler or signing error, check `xcrun swiftc --version` and `xcrun --sdk macosx --show-sdk-path`. If the script cannot identify the existing bundle, reinstall from a clean package. A failed build or signature check stops the registry installation. Rebuilding can cause macOS to ask for access again. Use History to check any uncertain save before creating another event.

## Inspect a local build

The script builds for the current CPU with Swift 5 language mode and a macOS 14 deployment target. It signs the temporary bundle ad hoc and verifies it before replacing the previous build. There is no Developer ID signature or Apple notarization. Each run rebuilds the helper if developer tools are available. If they are missing, the script leaves any existing helper in place. Before launching it, Calendar checks that the executable is available and the bundle version matches the app version.

Run these checks from the installed app folder:

```sh
bundle="native/Crew Calendar Bridge.app"
codesign --verify --strict "$bundle"
xcrun lipo -archs "$bundle/Contents/MacOS/CrewCalendarBridge"
```
