# User guide

[Back to README](README.md)

## Installation and updates

[Install Calendar from the Kiro Crew App Store or from source](README.md#install). Once enabled, **Calendar** appears in the sidebar at `/apps/crew-calendar`.

If you see `app_execution_denied`, open **Apps > Library**, enable Calendar, and review its trust prompt. You don't need to allow all third-party apps.

### Updating Calendar

- **App Store installation.** Open Calendar's listing in Crew and choose **Update** when it's available.
- **Local installation.** Repeat the [build steps](README.md#install-from-source) through `npm run package`. If you use Apple Calendar, run `npm run build:native` again. With Crew running, enter this command from the repository root.

  ```sh
  kirocrew app update crew-calendar --source "$PWD/.build/crew-calendar"
  ```

Always point the local installer at `.build/crew-calendar`. Installing the repository root would also copy development files, including files listed in `.gitignore`.

Finish any pending Apple Calendar saves before updating. Crew keeps your events, drafts and settings. If the update adds API permissions, you may need to disable and re-enable Calendar. macOS may ask for calendar access again. See [helper setup and recovery](MACOS_HELPER.md).

## Create your first event

1. Choose **Add event** or click an empty time slot to fill in the start time.
2. Enter a title and check the start and end times.
3. Under **Save to calendar**, choose **Crew Calendar**, then **Save**.

Select the event to edit or delete it. If you delete it by mistake, choose **Undo**. Later, you can open **History**, expand **Deleted events** and choose **Restore**.

Use the date picker to jump to a date. Search only covers the dates on screen. If you're not sure when the event was, switch to a wider view.

Calendar uses the time zone of the machine running Crew. When the clocks go back, choose the UTC offset for any time that occurs twice. Calendar won't accept a time the clocks skip over. If the system time zone changes while you're editing, check the updated times before saving.

Events and new drafts can last up to 168 hours. A week that includes a clock change can last 169 hours, so check the end time if Calendar asks you to shorten an event. You can still open an older draft over the limit and shorten it before saving.

Crew events stay in this installation. They don't sync between Crew installations, and Calendar doesn't send reminders.

## Schedule from a conversation

In a regular Crew chat, try “Add a release review to my calendar on Friday from 2 to 3 pm.” An explicit request like this counts as confirmation. You can ask Crew to save an event even when scheduling suggestions are off.

Events you add from chat go to **Crew Calendar**. Open an event and choose **Return to conversation** to pick up the discussion. You can edit the event in Crew, but you can't move it to Apple Calendar later.

### Keep a draft

Crew only saves a draft when you ask for one. Try “Keep Friday's design review as a draft until we hear back.” In **Saved drafts**, choose **Original conversation** to reread the discussion or **Review and edit** to change the details.

- **Save draft changes** keeps the draft for later.
- To put it on your Crew calendar, select **Crew Calendar** under **Save to calendar** and choose **Save as event**.
- To save it to [Apple Calendar](#connect-apple-calendar), choose a writable Apple calendar and select **Confirm on Mac**.

Saving the draft as an event keeps its link to the original conversation. If you confirm a draft in chat, Crew keeps its description unless you ask to change or clear it.

### Enable suggestions

1. Open **Calendar settings > Event suggestions in conversations**.
2. If setup is required, expand **Connect suggestions** and copy the command shown there.
3. In Crew's **Agent features > Hooks**, add the command as a `UserPromptSubmit` hook named `Crew Calendar · schedule suggestions`. Leave the condition empty, set a five-second timeout and enable the hook.
4. Return to Calendar and choose **Refresh settings**.
5. Expand **Enabled conversations**, select a conversation and choose **Add**. Turn suggestions on.

Suggestions start with your next message in each selected chat and may use additional tokens. Private, temporary and subagent conversations are excluded.

Crew should show the title, date, start and end times, and destination before asking you to agree. You can accept, suggest a different time or decline. If you decline or ignore the suggestion, Crew doesn't save an event.

## Connect Apple Calendar

You'll need macOS 14 or later and the [calendar helper](MACOS_HELPER.md) on the Mac running Crew. If you use Crew from another device, the permission and save prompts still appear on that Mac.

1. Open **Calendar settings > External calendar connections > Connect calendar**.
2. Allow full calendar access when macOS asks.
3. Select the calendars you want to see. You can set a default save destination separately.
4. Add a new event or open a saved draft. Under **Save to calendar**, choose an Apple calendar you can write to.
5. Choose **Confirm on Mac**. Check the details and the destination in the Mac window, then choose **Save to this calendar**.

Closing the panel in Crew leaves the Mac confirmation window open. Choose **Cancel** on the Mac to stop the save. The window closes after two minutes if you don't respond.

### Check a save

Open **History > Save status**. If the save is still pending or the outcome is unclear, you can't edit the event or submit it again. Choose **Check current save status** or **Verify save result** to check the original request.

A confirmed save means Calendar found the matching event on the Mac. It doesn't tell you whether the event has synced to iCloud or another device. If Calendar reports a previous save but can't verify it now, look for the event in Apple Calendar before creating another one.

### View limits

You can view up to 370 days at a time and load up to 5,000 Apple Calendar events across all selected calendars. The event limit excludes Crew events. If you hit either limit, pick a shorter date range.

## Supported behavior

| Action                         | Crew Calendar                            | Apple Calendar connection        |
| ------------------------------ | ---------------------------------------- | -------------------------------- |
| Create a timed event           | Save directly in the app or through chat | Confirm each save on the Mac     |
| Edit or delete an event        | Supported                                | Use the original calendar        |
| Recover a deleted event        | Use Undo or the deleted-events list      | Use the original calendar        |
| Browse calendar and list views | Supported                                | Supported for selected calendars |

Calendar can display existing all-day, multi-day and recurring Apple Calendar events. It doesn't create recurring or all-day events, invite attendees, send reminders, move events between calendars or schedule Crew tasks.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| Calendar is still loading after an update | Give Crew a few seconds to reload the app. If the time zone error stays on screen, choose **Check again**. |
| An event is missing | Check the date range, clear the search and make sure **Show > Events and drafts** is on. In **Calendar settings**, check **Show Crew Calendar** or select the Apple calendar you saved to. Choose **Refresh events** if you saved it in another window. |
| Calendar can't read an event record | Other events remain available, but Calendar may block new saves to prevent duplicates. Keep the original file and [back up the app data](#data-and-permissions) before attempting repairs. |
| Suggestions won't turn on | Check the hook, select at least one eligible chat and choose **Refresh settings**. Follow any setup or execution notice shown there. |
| Calendar access is denied | Open **System Settings > Privacy & Security > Calendars** on the Mac running Crew. |
| An Apple Calendar save is uncertain | [Check the original save](#check-a-save) before trying again. |
| You can't edit an Apple Calendar event | Open the event in Apple Calendar to edit it. |
| Calendar couldn't confirm a settings change | Choose **Refresh settings** to see whether the change took effect before trying again. |

## Data and permissions

To back up Calendar, finish any pending saves and copy the app's entire `data/` folder. The default location is `~/.kiro/crew/apps/crew-calendar/data/`. If you set `KIROCREW_HOME`, look under `$KIROCREW_HOME/apps/crew-calendar/data/`.

- `calendar/entries/` holds saved events and drafts.
- `calendar/` also holds your display choices and default calendar.
- `settings.json` holds your suggestion settings.
- `native-ledger/` holds the Mac helper's save records.

Trusting Calendar lets its Python code run with the permissions available to Crew. The manifest's `permissions.network: false` setting doesn't enforce an OS-level network restriction.

macOS asks separately for calendar access. You still confirm each save on your Mac. The helper adds a `crew-calendar://operation/...` URL to each event it creates so it can verify the save later. The URL contains only an identifier, with no conversation text or credentials.

Before uninstalling Calendar, remove or disable the suggestion hook if you added it and cancel any open Mac confirmation window. Crew keeps app data by default. Uninstalling Calendar leaves your Apple Calendar events and macOS calendar permissions in place. If you reinstall, you'll need to trust the app again.
