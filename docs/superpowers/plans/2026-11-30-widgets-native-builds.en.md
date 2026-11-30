[Polski](2026-11-30-widgets-native-builds.md) | [English](2026-11-30-widgets-native-builds.en.md) | [Deutsch](2026-11-30-widgets-native-builds.de.md)

# Native release 0.7.0/build 10

## Goal

Build new APK, AAB and iOS simulator packages containing notifications and widgets from committed main.

## Rules

No application identifier or Android signing-key change. Preserve other uncommitted work. EAS receives only reproducible committed source inputs according to .easignore. The Apple Developer account remains inactive, so no signed App Store distribution is prepared.

## Task 1

- [ ] Version 0.7.0, Android10 and iOS10; verify three version files, documentation and commit scope. Commit and push main; clean snapshot and EAS archive check.

## Task 2

- [ ] APK preview, AAB production and iOS native-check simulator; existing Android key and frozen signing credentials. Follow jobs to completion without store publication.

## Task 3

- [ ] Download artifacts, verify versions, identifiers, Android signature, native libraries, widget receivers and WidgetKit extension with App Group. Record SHA-256, results and limits in PL/EN/DE; commit and push main.
