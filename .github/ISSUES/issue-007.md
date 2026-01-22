---
title: "Implement todo priority levels with visual indicators"
labels: ["feature"]
assignees: []
---

## Description

The Todo interface already has a `priority` field, but it's not being used in the UI. Users should be able to set and see priority levels for their todos.

## Requirements

- Allow users to set priority when creating or editing a todo
- Display priority visually (colors, icons, or badges)
- Sort/filter todos by priority
- Default priority should be "medium"

## Visual Design

Consider using:
- Color coding (red for high, yellow for medium, green for low)
- Icons or badges
- Border colors
- Ensure it works in both light and dark themes

## Implementation

- Update TodoForm to include priority selection
- Update TodoItem to display priority
- Consider adding priority filter to the UI
- Update sorting logic if needed

## Files to Modify

- `src/components/TodoForm.tsx`
- `src/components/TodoItem.tsx`
- `src/App.tsx` (if filtering/sorting is added)

## Status

The data structure is already in place, but the UI implementation is pending. This would be a nice addition when we have time to work on it.
