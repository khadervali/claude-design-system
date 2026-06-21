iOS-style on/off toggle — green track when on, white knob.

```jsx
<Switch checked={on} onChange={setOn} label="Auto-publish posts" />
```

Controlled — pass `checked` and handle `onChange(next)`. Use for instant-apply settings, never as a form-submit choice.
