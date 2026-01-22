---
title: "Add ability to mark multiple todos as complete at once"
labels: ["feature", "enhancement"]
assignees: []
---

## Use Case

Users with many todos want to be able to select multiple items and mark them all as complete (or incomplete) in one action, rather than clicking each checkbox individually.

## Requirements

- Add a "Select All" or multi-select mode
- Allow users to select multiple todos via checkboxes
- Provide bulk actions: "Mark Selected as Complete", "Mark Selected as Incomplete", "Delete Selected"
- Clear visual indication of which items are selected
- Keyboard shortcuts would be nice (Ctrl+A to select all, etc.)

## Implementation Approach

This will require:
- Adding selection state management
- UI for entering/exiting selection mode
- Bulk action buttons that appear when items are selected
- Careful consideration of the UX flow

## Files to Modify

- `src/App.tsx` (add selection state)
- `src/components/TodoList.tsx`
- `src/components/TodoItem.tsx`
- New component for bulk actions toolbar

## Status

This is a larger feature that would be valuable, but it's not in our current roadmap. We're focusing on core functionality first. If someone wants to take this on, we'd be happy to review a PR.
