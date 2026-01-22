---
title: "Edit mode loses focus when clicking outside"
labels: ["bug", "ux"]
assignees: []
---

## Issue

When editing a todo by double-clicking, if the user clicks outside the input field, the edit mode closes but the changes might not be saved properly. The current behavior uses `onBlur` which might not always work as expected.

## Current Behavior

- Double-click to edit
- Click outside → edit mode closes
- Sometimes changes are lost, sometimes saved

## Expected Behavior

- Click outside should save changes (if valid) or cancel (if invalid/empty)
- Escape key should cancel and restore original text
- Enter key should save
- Clear visual feedback about what's happening

## Files to Check

- `src/components/TodoItem.tsx`

## Status

We're aware of this issue and will fix it internally. The edit behavior needs to be more consistent.
