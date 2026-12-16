# Simple Media Video Card

A Home Assistant dashboard card that plays the videos of any Media folder as a playlist.

![Card layout](images/card.svg)
*Illustration of the layout (not a screenshot). The real card uses icon buttons.*

## Features
- Works with Media sources that list videos (local folders, camera integrations)
- Previous, next, play/pause, sound, full screen, loop (list, video, off)
- Overlay controls that hide after a few seconds, or stay visible
- Date and time read from file names or titles
- Marking by words in file or folder names, with filter and two-level sort
- Refresh on a timer or when an entity changes
- Visual editor in English, French, Dutch and German

## Installation
1. Copy `simple-media-video-card.js` to `/config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/simple-media-video-card.js` as a **JavaScript module**.
3. Reload the browser, then add **Simple Media Video Card** to a dashboard.

After updating the file, change the resource URL (for example `?v=2`) to bypass the cache.

## Examples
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
entity: sensor.my_last_video
controls_hide: 0
```

## Options
| Option | Default | Description |
|---|---|---|
| `folder` | empty | Media folder to play |
| `depth` | `3` | Folder levels explored |
| `skip_folders` | `[]` | Skip subfolders containing these words |
| `max_items` | `200` | Maximum videos in the playlist |
| `sort` | `newest` | `newest` or `oldest` |
| `loop` | `list` | `list`, `one` or `off` |
| `autoplay` / `muted` | `true` | Start behaviour |
| `refresh` | `300` | Seconds, `0` to disable |
| `entity` | empty | Reload the list when it changes |
| `tag_mode` | `auto` | `auto` (prey, person, vehicle, animal, package), `manual`, `none` |
| `tags` | `[]` | Extra words to mark |
| `tag_source` | `both` | `file`, `folder` or `both` |
| `tag_label` / `tag_icon` | automatic | Label and sort button icon |
| `filter` | `all` | `all`, `tag`, `no_tag` |
| `tag_first` | `false` | Marked videos first |
| `date_format` | `auto` | Tokens `YYYY YY MM DD HH mm ss` |
| `fit` | `width` | `width` or `height` (fit to screen) |
| `controls_hide` | `3` | Seconds, `0` keeps buttons visible |
| `buttons` | all | `prev, pause, next, sound, filter, tag, loop, reload, full` |
| `show_title`, `show_date`, `show_time`, `show_count` | `true` | Header content |
| `show_filename` | `false` | Show the media title |

## Limitations
- Videos only, in a format your browser can play (MP4 H.264 is the safest).
- Very large folders are slow: Home Assistant returns a folder in one response.
- The card explores at most 80 folders per refresh.
- On iPhone, full screen uses the native player.
