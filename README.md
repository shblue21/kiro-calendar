<p align="center">
  <img src="ui/assets/store/hero-detail.jpg" alt="Purple calendar and conversation bubbles" width="960">
</p>

<h1 align="center">Crew Calendar</h1>

<p align="center">Schedule an event in a <a href="https://github.com/kirodotdev/KiroCrew">Kiro Crew</a> chat, then jump back to the conversation from your calendar.</p>

<p align="center">
  <a href="https://github.com/shblue21/kiro-calendar/actions/workflows/ci.yml"><img src="https://github.com/shblue21/kiro-calendar/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-7c3aed" alt="MIT license"></a>
  <a href="USER_GUIDE.md#supported-behavior"><img src="https://img.shields.io/badge/status-preview-a78bfa" alt="Preview release"></a>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="USER_GUIDE.md">User guide</a> ·
  <a href="DEVELOPMENT.md">Development</a>
</p>

<p align="center">
  <img src="assets/readme/calendar-week.png" alt="Crew Calendar week view with sample events and a saved draft" width="960">
</p>

In a regular Crew chat, try “Schedule a design review for Friday from 2 to 3 pm.” On Friday, open the event and choose **Return to conversation** to pick up where you left off.

<details>
<summary>Watch a conversation become an event</summary>

![Crew suggests a rehearsal time, the user agrees, and the event appears in Crew Calendar](assets/readme/conversation-demo.gif)

Recorded with a test event. The conversation is real, with a few pauses shortened.

</details>

## Install

Crew Calendar runs on macOS and Linux without a separate calendar account.

### From the Kiro Crew App Store

1. Open **Apps > Discover** and search for **Calendar** by Jihun Kim.
2. Choose **Install** and review the permissions and trust prompt.
3. If Calendar is disabled, enable it in **Apps > Library**. Then open **Calendar** from the sidebar.

To [connect Apple Calendar](MACOS_HELPER.md), you'll need macOS 14 or later. Install Xcode Command Line Tools or Xcode on the Mac running Crew before you install Calendar from the store. Crew builds the helper on that Mac.

### Install from source

With Kiro Crew and Node.js 22.18 or later installed, run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm --prefix ui ci --ignore-scripts
npm run package
# Optional on macOS. Local folder installs skip the helper build.
npm run build:native
kirocrew app install "$PWD/.build/crew-calendar"
```

Enable Calendar in **Apps > Library** and review the trust prompt if it appears. If you've already trusted Calendar, you can enable it with `kirocrew app enable crew-calendar` instead.

## Use Calendar

- Click an empty time slot or choose **Add event**. Pick a calendar under **Save to calendar**.
- If the time might change, ask Crew to keep a draft. Open **Saved drafts > Review and edit** when you're ready to confirm it.
- Browse by day, week, month or year, or switch to a list. You can search titles and descriptions within the dates you're viewing.
- Deleted a Crew event by mistake? Choose **Undo** or restore it later from **History > Deleted events**.

You can [turn on scheduling suggestions](USER_GUIDE.md#enable-suggestions) for individual chats. Crew waits for your approval before saving a suggested event.

On a Mac, you can [show Apple Calendar events](USER_GUIDE.md#connect-apple-calendar) alongside Crew events. Each new Apple Calendar save needs your confirmation on that Mac.

Crew events stay in this installation. Calendar doesn't send reminders or create recurring or all-day events. See [supported behavior](USER_GUIDE.md#supported-behavior) for details.

## More help

- [Installation and updates](USER_GUIDE.md#installation-and-updates)
- [Troubleshooting](USER_GUIDE.md#troubleshooting) and [data and permissions](USER_GUIDE.md#data-and-permissions)
- [Development](DEVELOPMENT.md)

## License

MIT. See [LICENSE](LICENSE). Bundled dependencies retain their own licenses, listed in [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt).
