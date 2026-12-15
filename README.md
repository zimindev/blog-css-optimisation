# CSS Optimisation: How to Make Styles Load Faster ⚡

![CSS Optimisation: How to Make Styles Load Faster](cover.png)

> Minification, removing unused CSS, loading print styles separately, Autoprefixer, font preloading and content-visibility.

📖 Read on the blog: [blog.zimin.dev/css-optimisation-how-to-make-styles-load-faster](https://blog.zimin.dev/css-optimisation-how-to-make-styles-load-faster/)

▶️ Live demo: [zimindev.github.io/blog-css-optimisation](https://zimindev.github.io/blog-css-optimisation/)

Hi, friends! By default CSS blocks rendering: until the styles are loaded, the visitor sees a blank page. So smaller and better organised CSS means a faster first screen. Here is what you can do.

## 1. Minify

Minification removes spaces, line breaks and comments. For the browser the result is the same.

```css
/* before */
.button {
  color: #ffffff;
  margin: 0px;
}

/* after */
.button{color:#fff;margin:0}
```

## 2. Autoprefixer and cssnano with PostCSS

Autoprefixer adds vendor prefixes only for the browsers you support, and cssnano minifies the result.

```bash
npm install -D postcss postcss-cli autoprefixer cssnano
```

`postcss.config.js`:

```javascript
module.exports = {
  plugins: [
    require('autoprefixer'),
    require('cssnano')({ preset: 'default' }),
  ],
};
```

`package.json`:

```json
{
  "scripts": {
    "css": "postcss src/style.css -o dist/style.min.css"
  },
  "browserslist": ["defaults"]
}
```

```bash
npm run css
```

## 3. Remove unused CSS

First see how much is unused: in Chrome DevTools press `Ctrl+Shift+P`, type "Coverage" and reload the page. Then PurgeCSS can help:

```bash
npx purgecss --css dist/style.css --content "**/*.html" --output dist/purged/
```

Be careful: classes that JavaScript adds may be removed too. Add them to the safelist and check the site after cleaning.

## 4. Don't block rendering without need

```html
<!-- does not block rendering on the screen -->
<link rel="stylesheet" href="print.css" media="print">

<!-- does not block on narrow screens -->
<link rel="stylesheet" href="desktop.css" media="(min-width: 1024px)">
```

The browser still downloads these files, but with a low priority.

## 5. Avoid @import

```css
/* the browser learns about this file only after loading the first one */
@import url("typography.css");
```

Use separate `<link>` tags or combine the files during the build.

## 6. Preload the main font

```html
<link rel="preload" href="/fonts/inter-variable.woff2"
      as="font" type="font/woff2" crossorigin>
```

Preload only the font used on the first screen. The `crossorigin` attribute is required even for fonts from your own domain.

## 7. Long pages: content-visibility

```css
.comments {
  content-visibility: auto;
  contain-intrinsic-size: auto 800px; /* approximate height */
}
```

The browser skips rendering the block until it comes close to the screen.

## Checklist

- CSS is minified and the server compresses it with gzip or Brotli.
- Unused styles are removed.
- There is no `@import` in the final file.
- Fonts are in WOFF2 format with `font-display: swap`.
- The result is measured in [PageSpeed Insights](https://pagespeed.web.dev/) before and after.

## Code examples

All snippets from the article as separate files:

- [01-minify.css](examples/01-minify.css)
- [02-autoprefixer-and-cssnano-with-postcss.sh](examples/02-autoprefixer-and-cssnano-with-postcss.sh)
- [03-autoprefixer-and-cssnano-with-postcss.js](examples/03-autoprefixer-and-cssnano-with-postcss.js)
- [04-autoprefixer-and-cssnano-with-postcss.json](examples/04-autoprefixer-and-cssnano-with-postcss.json)
- [05-autoprefixer-and-cssnano-with-postcss.sh](examples/05-autoprefixer-and-cssnano-with-postcss.sh)
- [06-remove-unused-css.sh](examples/06-remove-unused-css.sh)
- [07-dont-block-rendering-without-need.html](examples/07-dont-block-rendering-without-need.html)
- [08-avoid-import.css](examples/08-avoid-import.css)
- [09-preload-the-main-font.html](examples/09-preload-the-main-font.html)
- [10-long-pages-content-visibility.css](examples/10-long-pages-content-visibility.css)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
