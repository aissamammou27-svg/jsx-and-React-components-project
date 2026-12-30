# Waveroom | JSX and React components

A responsive product card for a fictional headphone store, built with Vite, React, Bootstrap and Bootstrap Icons.

## Run locally

Install dependencies with `npm ci`, then run `npm run dev` and open the URL printed by Vite. Use `npm run lint` to check the code and `npm run build` for the production build.

## Component structure

`src/App.jsx` combines four components in a Bootstrap card. Each imports the same default export from `src/product.js`.

- `Name.jsx` renders the product heading.
- `Price.jsx` formats the price in dollars.
- `Description.jsx` displays the product description.
- `Image.jsx` renders the local photograph with the product name as alt text.

Try selecting a favorite, changing the quantity and adding the headphones to the bag. The bag shows the total and supports removal. State resets on reload.

Photo by [C D-X on Unsplash](https://unsplash.com/photos/black-wireless-headphones-dBwadhWa-lI).
