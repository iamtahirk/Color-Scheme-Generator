# Color Scheme Generator

[Generate a palette](https://color-scheme-generator-01.netlify.app/)

Pick a starting colour and generate a five-colour palette. Click a swatch to copy its hex code straight into a stylesheet or design tool.

![Five swatches generated from a blue seed using the Triad scheme](color-scheme-generator.jpg)

## Try it

1. Choose a base colour with the colour picker.
2. Select one of eight schemes and generate the palette. Try **Monochrome** and **Triad** with the same starting colour to compare the results.
3. Click any swatch. A brief message confirms the copy action.

## How it works

The app sends the selected hex value and scheme to [The Color API](https://www.thecolorapi.com/), then renders the five returned colours and their hex values. It uses the browser's Clipboard API for copying.

## Run locally

With Node.js installed, run

```sh
git clone https://github.com/iamtahirk/Color-Scheme-Generator.git
cd Color-Scheme-Generator
npx serve .
```

Open the localhost URL printed in the terminal. Generating new palettes requires internet access. Copying works on localhost or HTTPS.

**Built with** HTML, CSS, JavaScript, Fetch and the Clipboard API.

## Credits

A solo project from the [Scrimba Frontend Developer Career Path](https://scrimba.com/learn/frontend), suggested by [Bob Ziroll](https://github.com/bobziroll).
