# 0xedu · Collectible meme previews

Select an image to see a local preview beside a set of example memes. The interface explores the idea of turning personal images or collectibles into expressive variations.

## What changes when a file is selected?

The local preview and the example collection serve different purposes. A reader can tell them apart by following one short interaction.

| Action | Expected preview | Example collection |
|---|---|---|
| Select image A | Image A appears | Unchanged |
| Replace with image B | Image B replaces A | Unchanged |
| Cancel the next picker | Image B remains | Unchanged |

The interesting implementation detail is the lifetime of a browser object URL. Holding on to every URL would keep references to previously selected files. Releasing it too early could leave the current preview unreadable.

## Implementation

In [App.js](src/App.js), follow `handleFileUpload` into the image preview and `itemData` into the examples. [The stylesheet](src/App.css) controls presentation. The selected image uses a browser object URL.

Start the React app, choose a disposable image, change it and cancel a subsequent selection. The preview should retain the most recent valid selection. Replaced object URLs are released when the selection changes or the component unmounts.

## Run locally

```sh
npm ci && npm start
```

## Prototype scope

The result area uses predefined examples. It does not demonstrate newly generated images, inherited traits or an on-chain transaction.

The next useful test is to repeat the replacement sequence, unmount the view and confirm that no old previews remain in use.
