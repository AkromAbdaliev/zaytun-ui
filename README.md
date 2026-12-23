<h1 align="center">Zaytun</h1>

<p align="center">
  A local marketplace for buying and selling secondhand goods in Tashkent.
</p>

<p align="center">
  <a href="#run-locally">Run locally</a> ·
  <a href="#try-the-marketplace">Try the marketplace</a> ·
  <a href="https://github.com/AkromAbdaliev/Zaytun">FastAPI backend</a>
</p>

![Zaytun on mobile showing the marketplace, a saved chair listing and a conversation about pickup](docs/marketplace.jpg)

<p align="center"><sub>Mobile views with sample listings and messages</sub></p>

Zaytun lets buyers search by district, compare prices in Uzbek soums (UZS), and message sellers directly. Each buyer has a separate conversation with the seller, even when several people ask about the same listing.

The responsive web app uses **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. The [Zaytun API](https://github.com/AkromAbdaliev/Zaytun) handles accounts, listings, photos, favourites, and messages.

## Run locally

Use Node.js 22.13+ (22.x) or 24.x with npm. Start the [backend](https://github.com/AkromAbdaliev/Zaytun#readme) at `http://127.0.0.1:8000` first. Verify it by opening the [API docs](http://127.0.0.1:8000/docs).

```bash
git clone https://github.com/AkromAbdaliev/zaytun-ui.git
cd zaytun-ui
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173) or the URL printed by Vite. No frontend `.env` file is required.

> **Starting with an empty database?** After applying the backend migrations, run `python -m app.categories.seed` from the backend directory with its virtual environment active. This adds categories without creating sample listings.

## Try the marketplace

1. **Publish an item.** Create an account, select **Sell an item**, and add a title, category, district, and price. A photo is optional. Enter `0` to give the item away.
2. **Find it as a buyer.** Open a private browser window and register a second account. Filter by district or price, open the item, and select the heart to save it.
3. **Arrange pickup.** Choose **Message seller**. Return to the first window and open **Messages** to reply. The inbox checks for new messages every five seconds while the page is visible.

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Type-check the app and build production files in `dist/` |
| `npm run preview` | Serve the latest build locally |

### API routing

The [API client](src/data/api.ts) sends requests to `/api`. During development, [Vite](vite.config.ts) forwards them to FastAPI and strips the prefix. For example, `/api/listing` becomes `http://127.0.0.1:8000/listing`.

For deployment, serve `dist/` and proxy `/api/*` to the backend on the same origin so the browser can send the HTTP-only session cookie. Route other application paths to `index.html` so opening a listing or conversation directly works on refresh.
