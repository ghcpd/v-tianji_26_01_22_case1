---
title: "Todo text input should trim whitespace on submit"
labels: ["bug"]
assignees: []
---

## Problem

If a user types spaces before or after the todo text, those spaces are included in the todo. This can lead to todos that look empty or have awkward spacing.

## Current Behavior

The form does trim the input, but there might be edge cases or the trimming might not be visible to the user before submission.

## Expected Behavior

- Leading and trailing whitespace should be removed
- Multiple consecutive spaces should be normalized (optional)
- User should see the trimmed version immediately
- Empty or whitespace-only todos should not be created

## Files to Check

- `src/components/TodoForm.tsx`

## Status

We'll fix this in our next bug fix pass. It's a minor issue but should be addressed.
