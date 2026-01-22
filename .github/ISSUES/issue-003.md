---
title: "Todos disappear after page refresh"
labels: ["bug", "feature"]
assignees: []
---

## Problem

When users refresh the page, all their todos are lost. This is frustrating for users who expect their data to persist.

## Expected Behavior

Todos should be saved automatically and restored when the page loads.

## Technical Considerations

- Use browser localStorage API
- Handle cases where localStorage might be disabled or full
- Consider data migration for future schema changes
- Test with large numbers of todos (100+)
- Handle corrupted data gracefully

## Files to Modify

- `src/App.tsx`
- Consider creating a custom hook for localStorage management

## Status

This is a known limitation we'd like to address. It requires careful handling of edge cases and error scenarios, so we're planning to tackle it when we have more bandwidth for thorough testing.
