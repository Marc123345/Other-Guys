# RoofCoat Leads for The Other Guys Construction — web deck

The PowerPoint rebuilt as a Next.js slide deck (14 slides, 1600 × 900 canvas scaled to any screen).

- `npm install` then `npm run dev` → http://localhost:5250
- Arrow keys / space / swipe to move, `F` for full screen. Link straight to a slide with `#5`.
- Slide copy lives in `components/slides.jsx`, one function per slide. Styles in `app/globals.css`.

## Embedding something

```jsx
import Embed from "./Embed";

<Embed src="https://www.youtube.com/embed/VIDEO_ID" title="Ad preview" height={520} />
<Embed html={`<iframe src="..."></iframe>`} />   // paste a provider's embed code
```

Put it inside any slide's `<Frame>`, or add a new slide function and list it in the `slides` array at the bottom of the file.
