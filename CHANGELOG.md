# Changelog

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
