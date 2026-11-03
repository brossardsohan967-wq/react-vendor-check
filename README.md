# react-vendor-check

Fake vendors copy portfolios. Check before you pay a deposit.

| | |
|---|---|
| Kind | React component |
| Widgets | AI and deepfake detector widget |
| Audience | couples hiring vendors |
| Referral code | `YOURCODE` placeholder |
| License | MIT |

## Setup

- [ ] `npm install`
- [ ] Copy `.env.example` to `.env` and set `VITE_FACESEEK_REF`.
- [ ] `npm run dev`

```bash
npm run dev
```

## Snippet

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

## Behaviour

`FaceSeekWidget` appends the provider's script tag to a div inside an effect and cleans up on unmount, so it plays well with route changes. The attribution line is rendered by the component, not left to you.

## Limits

- React StrictMode mounts effects twice in development; the cleanup removes the first script so you do not get two widgets.
- The component does nothing during server rendering; use it in client-only code.

## Links

- Demo: https://huggingface.co/spaces/FaceOnLive/Face-Search-Online/ (Hugging Face Space, runs in the browser).
- Please search only for photos you have the right to use. Some notes on doing that properly are in [docs/NOTES.md](docs/NOTES.md).
