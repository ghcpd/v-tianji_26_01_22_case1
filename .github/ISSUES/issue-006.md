---
title: "Stats component shows incorrect percentage calculation edge case"
labels: ["bug"]
assignees: []
---

## Bug Description

When there are 0 todos, the stats component shows "Progress: 0%" which is technically correct but might be confusing. Also, there's a potential division by zero issue that should be handled more explicitly.

## Steps to Reproduce

1. Open the app with no todos
2. Check the stats component
3. The percentage calculation might not handle edge cases well

## Expected Behavior

- When total is 0, maybe show "N/A" or "—" instead of "0%"
- Ensure no division by zero errors
- Consider what makes sense UX-wise for empty state

## Files to Check

- `src/components/TodoStats.tsx`

## Status

We'll fix this in the next bug fix cycle.
