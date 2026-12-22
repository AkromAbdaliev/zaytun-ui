# Zaytun UI

Use the `ponytail:ponytail` skill in full mode for every prompt in this project unless the user changes the level or turns it off.

## Implementation

- Keep the implementation simple and maintainable.
- Avoid premature abstractions and unnecessary dependencies.
- Use TypeScript with proper typing. Avoid `any` unless justified.
- Preserve the existing design system and responsiveness.
- Do not modify unrelated code.
- Reuse existing components where appropriate.
- Follow modern React best practices.

## Motion and transitions

- Keep interactions smooth and consistent on mobile and desktop. Use the location dialog in `src/index.css` as the reference for easing and timing.
- Let dialogs slide up from the bottom and fade out gently. Use subtle feedback for buttons and selections.
- Keep the page scrollbar and layout stable when overlays open and close.
- Respect `prefers-reduced-motion` and keep controls responsive during transitions.

## Communication

- Explain unfamiliar React concepts introduced by the implementation.
- Summarize the changes concisely.

## Git commits

- Commit each completed feature or fix separately, in the order it was built.
- Include only files and changes that belong to that feature or fix.
- Start every commit message with `add ` for new features or additions and `fix ` for corrections.
- Write the entire message in lowercase. Use a short description after the first word, with no colon or other prefix.

Examples

```text
add responsive footer
fix mobile search placeholder
```
