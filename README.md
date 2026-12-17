# 0xedu · What changes when you choose a meme?

I was interested in how two digital collectibles might pass traits to a new meme. This React prototype captures the first interaction, comparing an image from your computer with [three sample GIFs](public/gifs). The distinction between a chosen input and a fixed example is visible in the code.

## Try replacing an image

| Interaction | Preview | Example strip |
|---|---|---|
| Choose image A | Browser creates a URL for A | Three cats |
| Choose image B | B replaces A and the old URL is released | Same three cats |
| Cancel another selection | B stays visible | Same three cats |

In [`handleFileUpload`](src/App.js#L49-L72), only a valid selection changes the file state. The effect releases the previous object URL on replacement and the current one on unmount. A separate `itemData` array supplies the examples.

A local preview makes the interaction cheap to try. It leaves a harder design question open. Which visible traits came from each parent, and how could someone verify that? The sample GIFs are fixed assets. Trait inheritance, image generation and on-chain transactions are outside this build.

<details>
<summary>Run the preview</summary>

```sh
npm ci && npm start
```

Use two disposable images and compare the sequence above with the rendered [React view](src/App.js) and [styles](src/App.css). To examine object lifetime, inspect `URL.createObjectURL` and `URL.revokeObjectURL` during replacement and unmount.

</details>
