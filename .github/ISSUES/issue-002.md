---
title: "Add confirmation dialog before deleting todos"
labels: ["enhancement", "ux"]
assignees: []
---

## Description

Users have reported accidentally deleting todos when they meant to edit them. Adding a confirmation step would prevent accidental data loss.

## Proposed Solution

Show a confirmation dialog or toast notification when a user clicks the delete button. The dialog should:
- Ask "Are you sure you want to delete this todo?"
- Have "Cancel" and "Delete" options
- Be accessible via keyboard navigation
- Not be too intrusive (consider a non-blocking toast)

## Implementation Notes

You might want to create a reusable confirmation component that can be used elsewhere in the app. Consider using React portals for the dialog overlay.

## Files to Modify

- `src/components/TodoItem.tsx`
- Possibly create `src/components/ConfirmDialog.tsx`

## Status

This is a good UX improvement we'd like to see, but it's not currently in our immediate sprint. We'd be happy to review a PR if someone wants to tackle it.
