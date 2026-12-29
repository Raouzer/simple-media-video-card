# Simple Media Video Card

A Home Assistant dashboard card that plays the videos of any **Media** folder as a looping playlist. It works with local folders and with camera integrations that expose their recordings in the Media browser.

![Card and visual editor](images/card.png)
*The visual editor with a live preview of the card.*

## Features
- Plays every video found in a Media folder and its subfolders, in a loop
- Large Previous, Play/Pause and Next buttons in the middle of the video, made for touch screens
- Overlay controls that hide after a few seconds, or stay visible; optional always-visible Previous and Next
- Sound, loop mode (list, video, off), refresh and full screen buttons
- Date and time read from file names or titles, with automatic detection or a chosen format
- Marking by words found in file or folder names, with filter and two-level sort
- One filter entry per mark and per subfolder (for example `Last 7 Days`)
- Refresh on a timer, or as soon as one of several entities changes, with a small indicator while it runs
- Visual editor, in English, French, Dutch and German (the language of your Home Assistant profile)

## Installation

### With HACS
[![Open your Home Assistant instance and open this repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Raouzer&repository=simple-media-video-card&category=plugin)

1. Click the button above, or open HACS and search for **Simple Media Video Card**.
2. Click **Download**, then reload the browser.

If the card is not found in the HACS search, add this repository by hand: in HACS, open the menu (⋮), choose **Custom repositories**, add the URL of this repository with the category **Dashboard**, then follow the steps above.

### Manually
1. Copy `simple-media-video-card.js` to `/config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/simple-media-video-card.js` as a **JavaScript module**. (Resources are shown only with advanced mode enabled in your profile.)
3. Reload the browser, then add **Simple Media Video Card** to a dashboard.

After updating the file, change the resource URL (for example `?v=2`) to bypass the browser cache.

## Configuration
Everything can be set in the visual editor. To choose the folder, use the folder tree in the **Source** section of the editor: click the small arrow to unfold a folder, click its name to choose it. The card starts empty: choose a folder first. The same settings are available in YAML.

### Examples
Local camera recordings:
```yaml
type: custom:simple-media-video-card
title: Garden
folder: media-source://media_source/local/cameras
date_format: YYYYMMDD_HHmmss
```
Marked clips first, refreshed by an entity (replace with your own):
```yaml
type: custom:simple-media-video-card
folder: media-source://media_source/local/cameras
tag_mode: manual
tags: [person]
tag_label: Person
tag_first: true
entities:
  - sensor.my_last_video
controls_hide: 0
```
Buttons always visible on a tablet:
```yaml
type: custom:simple-media-video-card
folder: media-source://media_source/local/cameras
controls_hide: 0
```

### Options
| Option | Default | Description |
|---|---|---|
| `folder` | empty | Media folder to play |
| `title` | `Videos` | Title shown in the header |
| `depth` | `3` | Folder levels explored (`1` = no subfolders) |
| `skip_folders` | `[]` | Skip subfolders whose name contains one of these words |
| `max_items` | `200` | Maximum videos in the playlist |
| `sort` | `newest` | `newest` or `oldest` |
| `loop` | `list` | `list`, `one` or `off` |
| `autoplay` / `muted` | `true` | Start behaviour |
| `refresh` | `300` | Refresh interval in seconds, `0` to disable |
| `refresh_latest` | `false` | On each refresh, jump to the most recent video (unless it is already playing). With a `refresh` timer this also pulls you back while you browse older videos: use `refresh: 0` and `entities` instead |
| `entities` | `[]` | Reload the list when any of these entities changes (several changes at once reload only once) |
| `entity` | empty | Same, for a single entity (still supported; the editor moves it into `entities`) |
| `tag_mode` | `auto` | `auto` (see below), `manual` or `none` |
| `tags` | `[]` | Words that mark a video (see below) |
| `ignore_words` | `[]` | Words removed from file, title and folder names before detecting marks, for example the name of a camera |
| `marks_off` | `[]` | Automatic marks to disable: `prey`, `person`, `vehicle`, `bicycle`, `animal`, `cat`, `dog`, `package`, `visitor`, `face` |
| `tag_source` | `both` | Search marks in `file` names, `folder` names or `both` |
| `tag_label` / `tag_icon` | automatic | Label of the mark filter and icon of the sort button |
| `filter` | `all` | Filter at start: `all`, `tag` or `no_tag` |
| `tag_first` | `false` | Two-level sort: marked videos first, then by date |
| `date_format` | `auto` | Tokens `YYYY YY MM DD HH mm ss`, for example `YYYY-MM-DD_HH-mm-ss` |
| `date_regex` | built in | Advanced: regular expression with groups year, month, day, hour, minute, second |
| `controls_hide` | `3` | Seconds before the buttons hide, `0` keeps them visible |
| `nav_always` | `false` | Keep Previous and Next visible, semi-transparent |
| `buttons` | all | `prev, pause, next, sound, filter, tag, loop, reload, full` |
| `show_title`, `show_date`, `show_time`, `show_count` | `true` | Header content |
| `show_filename` | `false` | Show the media title |
| `show_mark_icon` | `true` | Show the icon of the detected type under the counter |
| `mark_icons` | `{}` | Your own icon per mark, as `mark: icon`. Automatic marks use their id (`prey`, `person`, `vehicle`, `bicycle`, `animal`, `cat`, `dog`, `package`, `visitor`, `face`), manual marks use their word. Example below the table. |
| `show_refresh` | `true` | Show a small spinning icon next to the counter while the list refreshes |

## Dates
By default the date is detected in the file name or title, for example `2026-12-02_06-37-12`, `20261202_063712`, `02-12-2026 06:37:12` or `12/02/26 06:37:12`. A date such as `02/12/2026` is read month first: choose a format like `DD/MM/YYYY HH:mm:ss` if the day comes first. In the editor, an example taken from your folder shows how the date is understood.

## Marking and filters

![Card with a detection icon and the filter list](images/card-filter.png)
*The card in a dashboard: the detection icon at the top right and the filter list at the bottom.*

**Marks** let you filter videos and sort the marked ones first. The `tag_mode` option has three values:

- `auto`: the words below are searched, plus your own `tags`.
- `manual`: only your own `tags` are searched.
- `none`: no marking, no filter list and no two-level sort.

With `tag_mode: auto`, these whole words are searched in file names, titles and folder names (case is ignored, plurals are accepted):

| Mark | Words | Icon |
|---|---|---|
| Prey | `prey`, `proie`, 🐭 | `mdi:rodent` |
| Person | `person`, `personne`, `people` | `mdi:account` |
| Vehicle | `vehicle`, `véhicule`, `car`, `truck` | `mdi:car` |
| Bicycle | `bicycle`, `bike`, `vélo` | `mdi:bicycle` |
| Animal | `animal`, `pet` | `mdi:paw` |
| Cat | `cat`, `chat` | `mdi:cat` |
| Dog | `dog`, `chien` | `mdi:dog` |
| Package | `package`, `colis` | `mdi:package-variant-closed` |
| Visitor | `visitor`, `visiteur` | `mdi:doorbell` |
| Face | `face`, `visage` | `mdi:face-recognition` |

**Camera or folder names can trigger marks.** The words are also searched in the folder names of the path, so a camera named `Package box` marks all its videos as *Package*. Add the name to `ignore_words` (for example `ignore_words: [Package box]`), or turn the mark off with `marks_off: [package]`. A real package detection is still found if the name of the event contains the word elsewhere.

The icon of each detected type is shown in the top right corner, under the counter, one per mark (turn it off with `show_mark_icon: false`). A video marked with your own words shows a generic tag icon.

To use your own icons (any [Material Design icon](https://pictogrammers.com/library/mdi/)), set `mark_icons` or use the **Detection icons** section of the editor (pick a mark in the list, press **Add**, then choose its icon; clear the icon to go back to the default one):

```yaml
mark_icons:
  person: mdi:run
  cat: mdi:cat
  zorro: mdi:robot   # a manual mark (a word of `tags`)
```

Each mark found gets its own entry in the filter list, followed by **Unmarked**. The list only offers marks that exist in the loaded videos. In the editor, **Marking → Words to mark** suggests the words found in your file names and subfolders.

Every subfolder below the selected folder (for example `7 Days` or `November`) also becomes a filter entry, unless `tag_source` is `file` or `tag_mode` is `none`. Folder entries do not affect the two-level sort.

## Layout

In a *Sections* view, use the **Layout** tab of the card to choose the number of columns (6 to 12) and rows (3 or more). With rows left on automatic, the card follows the video ratio; with a number of rows, the video fills the card.

## Limitations
- Videos only, in a format your browser can play (MP4 H.264 is the safest).
- Very large folders are slow: Home Assistant returns a folder in one response, and the card must wait for it. Choose a more precise folder, or lower the number of events kept by the integration.
- Some integrations truncate their folders (for example UniFi Protect shows `1000 TRUNCATED`): only the listed videos are played.
- The card explores at most 80 folders per refresh. Use `skip_folders` to leave out periods you do not need.
- On iPhone, full screen uses the native player.

## Troubleshooting
- **The card is not found:** check that the resource is declared as a **JavaScript module**, then reload the page with Ctrl+F5.
- **Old behaviour after an update:** change the resource URL (`?v=2`, `?v=3`…) and clear the cache of the mobile app.
- **A video does not play:** the format or codec is probably not supported by your browser.
- **The filter list only shows "All":** no mark was found. Check `tag_mode`, `tag_source`, or add your own words in `tags`.
- **Autoplay does not start:** browsers often block it when the sound is on; keep `muted: true`.

## Changelog
See [CHANGELOG.md](CHANGELOG.md).

## License
See [LICENSE](LICENSE).

## Credits
This card was developed with the help of [Claude](https://claude.ai), an AI assistant made by Anthropic, and tested on a real Home Assistant installation by its author.
