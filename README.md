# neargpu.com

The website of [nearGPU](https://github.com/nearGPU/neargpu), which runs open-weights models on your own Mac and rents a cloud GPU when the Mac is full. It's online at [neargpu.com](https://neargpu.com).

For now it is one page, with no dependencies and no build step. Open `public/index.html` in a browser to see it.

| Path                        | What it holds                                                  |
| :-------------------------- | :------------------------------------------------------------- |
| `public/index.html`         | The homepage: text, styles, drawings and script                |
| `public/homepage.config.js` | Which clouds the homepage shows                                |
| `public/brand/`             | The logo, the icons, and the pictures shown with a shared link |
| `public/fonts/`             | The two fonts of the page, each with the basic Latin letters   |
| `vercel.json`               | How Vercel serves the site                                     |

Everything in `public/` is meant to go online, and nothing else is.

nearGPU's guides stay [next to its code](https://github.com/nearGPU/neargpu/tree/main/docs). Change them there.

## Show or hide a cloud

In `public/homepage.config.js`, set the cloud to `true` or `false`, save the file and reload the page. The comments in that file say what nearGPU still needs before a hidden cloud can be shown.

If the file is missing or has a typing error, the page shows RunPod alone.

## Before you change the page

Scrolling belongs to the visitor. The page snaps to its screens with CSS, and no script may move it.

The drawings are laid out separately for a desktop, a phone, a phone held sideways, and a system set to reduce motion. Look at all four after a change.

`vercel.json` only lets the page load files from this site. Anything else has to be added there first.

## License

The code here is under the [Apache License 2.0](./LICENSE). It doesn't cover the name nearGPU, the logo or the icon, neither the files in `public/brand/` nor the logo on the page.

The page is set in SN Pro and Cascadia Mono, and the letters of the logo are drawn from SN Pro. Both fonts have their own license: [SN Pro](./public/brand/SN-Pro-licence.txt), [Cascadia Mono](./public/fonts/Cascadia-Mono-licence.txt).
