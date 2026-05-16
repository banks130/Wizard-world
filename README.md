# WIZARD — $MAGIC on Solana

> The Magic is in the Community

A community-driven meme token landing page on Solana.

## Structure

```
├── index.html        # Main landing page (image-first hero)
├── src/
│   ├── styles.css    # All styles
│   ├── main.js       # Interactivity (stars, portal gate, scroll effects)
│   └── assets/       # Images (wizard-hero.jpeg, wizard-sigil.png, wizard-icon.png)
└── README.md
```

## Assets needed

Place these in `src/assets/`:
- `wizard-hero.jpeg` — main hero image (shown first above text)
- `wizard-sigil.png` — circular sigil for portal loading screen & nav icon
- `wizard-icon.png` — small nav icon

## Customization

- **Contract Address** — update `id="ca-text"` in `index.html` with your CA
- **Social links** — update Twitter/Telegram/DexScreener URLs in `index.html`
- **Tokenomics** — update supply numbers in the tokenomics section

## Deploy

Host the root folder on any static host (GitHub Pages, Vercel, Netlify, etc.)

### GitHub Pages

Push to `main` branch and enable GitHub Pages from Settings → Pages → Source: main / root.
