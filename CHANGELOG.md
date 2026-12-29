# Changelog

## 1.2.2 (2026-12-29)

### Fixed
- Coming back to a dashboard page, the video is playing again when `autoplay` is on (the browser pauses it when the card leaves the page). If the browser blocks it, the Play button is still there.

## 1.2.1 (2026-12-29)

### Changed
- README: the HACS installation now has a button that opens the card directly in HACS, and no longer requires adding a custom repository.

### Fixed
- A file name containing a bare `%` (for example `100% zoom.mp4`) no longer makes the whole folder unreadable: when the name cannot be URL-decoded, the raw name is used. Thanks to @frenck for spotting it.

## 1.2.0 (2026-12-23)

### Added
- `mark_icons` option: choose your own icon for each mark, automatic (prey, person…) or manual (any word of `tags`). Without a choice, the default icon is used. In the editor, the **Detection icons** section lets you pick a mark in a list and press **Add** to choose its icon; marks you do not add keep the default icon.
- Sections view: the card can be resized with the columns (6 to 12) and rows (3 or more) selector of the layout. With a number of rows chosen, the video fills the card (black bars if the ratio differs); with automatic rows, the height still follows the video.
- Small cards (6 columns, or few rows): smaller buttons, one-line title and a single row of controls, so nothing overlaps. Cards of normal size (9 or 12 columns) keep the same layout as before.
- Preview in the dashboard card picker (*By card*): without a folder, the card shows a placeholder with an icon and the instruction to choose a folder.

### Changed
- Editor: all the sections are folded by default (Source included) and spaced the same way.

### Fixed
- The buttons no longer come back by themselves each time a new video starts: once hidden, they only reappear on a mouse move or a touch. Previous and Next kept visible with `nav_always` are not affected.

### Removed
- The `fit` option (card width / screen height). The card height is now set with the rows selector of the Sections layout; a `fit` left in a configuration is ignored.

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
