# Letters to Botanically Yours

An advice column site for the UVA community in Charlottesville, Virginia, in which plants, trees, and other vegetation answer life's questions. Inspired by Morven Farm (UVA's Sustainability Lab). Plain HTML, CSS, and JavaScript. No build step.

This is an independent pilot. It is not an official program of the University of Virginia or the Morven Sustainability Lab, and it uses no UVA or Morven logos.

## Edit the site

- **Where letters are sent:** open `script.js` and change the `email` value in the `CLUB` block.
- **Wording and sample letters:** edit `index.html`. Each letter is one `<article class="letter">` block.
- **Colors and fonts:** change the variables at the top of `style.css`.

## Logo files

- `wordmark.svg` is the full logo. The lettering is Fraunces (SemiBold, open license) converted to outlines, so it looks the same everywhere with no font needed. The capital Y is the regular Fraunces letter with a thin light-brown root system spreading from its base, and the dot on the i is a leaf.
- `logo.svg` is the stamp mark with a heart-shaped leaf. It is the browser tab icon and works as a small profile picture.

The wordmark is dark green and meant for light backgrounds.

## Publish with GitHub Pages

1. Open the repository on github.com and go to **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then save.
4. After a minute or two the site is live at `https://<username>.github.io/<repository-name>/`.

The repository has to be public for free GitHub Pages.
