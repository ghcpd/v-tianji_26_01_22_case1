---
title: "Implement undo/redo functionality for todo operations"
labels: ["feature", "enhancement"]
assignees: []
---

## Description

Users sometimes make mistakes when managing their todos. Being able to undo and redo actions would greatly improve the user experience and reduce frustration from accidental deletions or changes.

## Requirements

- Undo last action (add, delete, toggle, edit)
- Redo undone action
- Keyboard shortcuts: Ctrl+Z (Cmd+Z on Mac) for undo, Ctrl+Y or Ctrl+Shift+Z for redo
- Visual feedback showing when undo/redo is available
- History limit to prevent memory issues (e.g., last 50 actions)

## Technical Considerations

- Implement command pattern or state history management
- Store action history efficiently
- Handle edge cases (undo when list is empty, etc.)
- Consider performance with large history
- Maybe show undo toast notification after actions

## Implementation Approach

- Create a custom hook for undo/redo functionality
- Wrap todo operations to track history
- Add UI controls for undo/redo
- Implement keyboard shortcuts globally

## Files to Modify

- `src/App.tsx`
- Create `src/hooks/useUndoRedo.ts`
- Add undo/redo UI controls

## Status

This would be a nice-to-have feature that requires careful state management. We're open to different implementation approaches but haven't prioritized it yet. If someone wants to explore this, we'd be interested in seeing a proof of concept.
