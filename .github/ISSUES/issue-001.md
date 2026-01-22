---
title: "Fix theme toggle button alignment in header"
labels: ["bug", "ui"]
assignees: []
---

## Problem

The theme toggle button in the header appears slightly misaligned when viewed on different screen sizes. The button doesn't align perfectly with the title text.

## Current Behavior

The theme toggle button and header title are in a flex container, but the vertical alignment seems off on some devices.

## Expected Behavior

The theme toggle button should be perfectly aligned with the header title, both vertically and horizontally centered.

## Files to Check

- `src/App.css`
- `src/components/ThemeToggle.css`

## Additional Context

This might be related to the flexbox alignment or the button's internal padding. Test on different viewport sizes to ensure consistent alignment.

## Status

We'll address this in our next UI polish pass.
