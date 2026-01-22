---
title: "Add ability to filter todos by completion status"
labels: ["feature"]
assignees: []
---

## Description

Users want to be able to view only active todos, only completed todos, or all todos. This would help manage large lists more effectively.

## Requirements

- Add filter buttons: "All", "Active", "Completed"
- Filter state should persist (maybe in URL or localStorage)
- Update stats to reflect filtered view
- Clear visual indication of active filter

## UI/UX Considerations

- Where should the filter controls be placed? (Above the list, in the header, etc.)
- Should the filter state be saved?
- How to handle empty states for each filter?

## Implementation

- Add filter state to App component
- Create FilterBar component or add to existing UI
- Update TodoList to accept filtered todos
- Consider URL parameters for shareable filtered views

## Files to Modify

- `src/App.tsx`
- `src/components/TodoList.tsx`
- Create `src/components/FilterBar.tsx` (optional)

## Status

This is a useful feature that's on our wishlist. We're still considering the best UI/UX approach, so it's not scheduled yet. Open to ideas and contributions.
