# 0xedu • Collectible meme previews

Select an image to see a local preview beside a set of example memes. The interface explores the idea of turning personal images or collectibles into expressive variations.

## How it works

In [App.js](src/App.js), follow `handleFileUpload` into the image preview and `itemData` into the examples. [The stylesheet](src/App.css) controls presentation. The selected image uses a browser object URL.

Start the React app, choose a disposable image, change it and cancel a subsequent selection. The preview should retain the most recent valid selection. Replaced object URLs are released when the selection changes or the component unmounts.

## Local setup

```sh
npm ci && npm start
```

## What you can inspect

The result area uses predefined examples. It does not demonstrate newly generated images, inherited traits or an on-chain transaction.

Local verification covered syntax in 5 JavaScript or TypeScript files. The command above is a setup path. A complete application build remains unverified.
