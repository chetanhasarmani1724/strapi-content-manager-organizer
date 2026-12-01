# Changelog

All notable changes to this project will be documented in this file.


## [2.1.0] - 2026-12-01

### Added
- **Translations:** Settings page in English, Spanish, French, German, Arabic and Turkish. Enable a language in your project's `src/admin/app` config.

### Fixed
- **Hidden Content Types:** Content types hidden from the Content Manager (`visible: false`) no longer appear in settings.
- **Duplicate Names:** Content types that share a name (e.g. from two plugins) can now be grouped separately.
- **Sidebar Search:** Clearing the search (clear button or Escape) now restores the groups.
- **Sidebar Items:** Content types added while the menu is organized no longer disappear.

## [2.0.3] - 2026-08-18

### Fixed
- **Small Screens:** Fixed the configured menu rendering blank on mobile and small tablets (below 768px) — the sidebar organizer now runs on Strapi's full-page Content Manager navigation at the base route.
- **Group Heights:** Groups organized while the sidebar was hidden no longer appear collapsed (empty) after rotating or resizing across the 768px breakpoint.
- **Text Size Consistency:** Group labels and menu item links now use Strapi's desktop menu text size (1.4rem) consistently on desktop, tablet, and mobile.

## [2.0.2] - 2026-08-11

### Fixed
- **List View Pagination:** Fixed the sidebar organizer breaking pagination in the Content Manager list view.

## [2.0.1] - 2026-06-30

### Fixed
- **Plugin Content Types Visibility:** Fixed extraction and processing logic in the sidebar organizer to prevent non-API content types (like `User` from the `users-permissions` plugin) from being hidden.
- **Plugin Content Types Grouping:** Enabled grouping support for plugin-provided content types in the Settings dashboard.

## [2.0.0] - 2026-06-30

### Added
- **Single Types Support:** Added full support for organizing Single Types alongside Collection Types.
- **Drag & Drop Interface:** Completely revamped the Settings UI with a modern, drag-and-drop system using `@dnd-kit`.
- **Separate Tabs:** Added dedicated tabs in Settings for managing Collection Types and Single Types independently.
- **Group Management Modals:** Creating and renaming groups is now handled via clean modal dialogs.
- **Configurable "Ungrouped" Items:** The "Other" group is now fully customizable (label and expanded state).
- **Search Support:** Sidebar search now flawlessly works with groups without breaking the DOM.
- **Alphabetical Sorting:** Groups and items now sort alphabetically by default.
- **Group Statistics:** Group cards now display item counts.
- **UX Improvements:** Already assigned items in the settings page are now shown as disabled (grayed out) with a helpful tooltip.

## [1.0.1] - 2026-06-03
### Fixed
- Sidebar groups now always reset to `defaultExpanded` config values on navigation — removed localStorage persistence for expand/collapse state
- Single-item groups now render directly at top level without a collapsible wrapper
- "Other" (ungrouped) group now defaults to collapsed

## [1.0.0] - 2026-05-18

### Added

- 🎉 Initial release
- Organize Content Manager sidebar into collapsible grouped sections
- Admin settings page for configuring groups via JSON editor
- Server-side API for persisting group configuration
- Full Strapi 5 compatibility
- Light and dark theme support with automatic detection
- Drag-and-drop ready architecture
- MIT License

### Technical

- Admin panel built with Strapi Design System v2
- TypeScript throughout (admin + server)
- DOM-based sidebar injection for zero-conflict integration
- `strapi-plugin build` / `verify` compatible

[Unreleased]: https://github.com/chetanhasarmani1724/strapi-content-manager-organizer/compare/v2.0.2...HEAD
[2.0.2]: https://github.com/chetanhasarmani1724/strapi-content-manager-organizer/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/chetanhasarmani1724/strapi-content-manager-organizer/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/chetanhasarmani1724/strapi-content-manager-organizer/compare/v1.0.1...v2.0.0
[1.0.1]: https://github.com/chetanhasarmani1724/strapi-content-manager-organizer/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/chetanhasarmani1724/strapi-content-manager-organizer/releases/tag/v1.0.0
