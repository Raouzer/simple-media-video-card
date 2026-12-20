# Changelog

## 1.1.0 (2026-12-20)

### Changed
- Folder picker in the editor: a folder tree. The small arrow unfolds a folder (one level is loaded at a time), a click on the name chooses it. The folder address can still be typed (advanced).

### Added
- `ignore_words` option: words removed from file, title and folder names before detecting marks, so that a camera name such as "Package box" does not mark every video.
- `marks_off` option: turn off individual automatic marks. Both are available in the editor (Marking).
- Detection icon: the icon of the detected type (person, vehicle, cat…) is shown under the counter, one per mark. Turn it off with `show_mark_icon: false` or in the editor (Display).
- `refresh_latest` option (off by default): on each refresh the card jumps to the most recent video, by date, unless it is already playing.
- `entities` option: several entities can trigger the refresh. Simultaneous changes cause a single reload. The `entity` option still works; the editor moves it into `entities`.
- Refresh indicator: a small spinning icon next to the counter while the list is refreshed (timer, entity change or Refresh button). It stays visible for at least one second. Turn it off with `show_refresh: false` or in the editor (Display).

## 1.0.0

First public release.

### Added
- Large Previous, Play/Pause and Next buttons in the middle of the video, for tablets and phones.
- `nav_always` option: Previous and Next stay visible, semi-transparent, after the other controls hide.
- Automatic marks: bicycle, cat, dog, visitor and face, next to prey, person, vehicle, animal and package.
- One filter entry per mark, and one per subfolder below the selected folder.
- README: options, date formats, automatic detection words, limitations and troubleshooting.

### Changed
- Previous, Play/Pause and Next moved from the bottom bar to the middle of the video.
- Automatic detection matches whole words only (plurals accepted).
- Folder entries show only the last level of long folder titles.
- Code comments translated to English.

### Removed
- The `tag_regex` option. Use `tags` instead; a `tag_regex` left in a configuration is ignored.

## 0.12
- Visual editor, multilingual interface (English, French, Dutch, German), automatic and manual marking, date format choice, entity-triggered refresh.
