# Changelog

## 0.18 (changes since 0.12)

### Added
- Large Previous, Play/Pause and Next buttons in the middle of the video, for tablets and phones.
- `nav_always` option: Previous and Next stay visible, semi-transparent, after the other controls hide.
- New automatic marks: bicycle, cat, dog, visitor, face.
- One filter entry per mark, instead of a single combined entry.
- One filter entry per subfolder below the selected folder (in `auto` and `manual` modes).

### Changed
- Previous, Play/Pause and Next moved from the bottom bar to the middle of the video.
- Automatic detection matches whole words only (plurals accepted).
- Folder entries show only the last level of long folder titles.
- A legacy `tag_regex` is converted to `tags` when the card is edited.
- README: automatic detection words and new options documented.
