Soft pill chip for filters and category selection.

```jsx
<Tag active>All</Tag>
<Tag>Social</Tag>
<Tag onRemove={() => drop(id)}>Instagram</Tag>
```

Soft grey by default; `active` fills it ink-black for the selected filter. Add `onRemove` for dismissible input tokens, `dotColor` to color-code.
