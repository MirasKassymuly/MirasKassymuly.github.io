# Miras Kassymuly — Data Science Portfolio

Live portfolio website: **https://miraskassymuly.github.io/**

Built for **SDS 307: Modern Regression Analysis** (Homework 3: Data Science Portfolio).

## Projects

1. **[CoinMarketCap Cryptocurrency Market Analysis](projects/coinmarketcap-analysis/index.html)** — Exploratory data analysis and correlation study of 3,564 cryptocurrencies scraped from the CoinMarketCap API (`r = 0.631` between market cap and 24h trading volume).
2. **[MyAnimeList Anime Rating Prediction](projects/myanimelist-rating-prediction/index.html)** — Feature engineering and regression modeling (Ridge Regression vs. Random Forest, test `R² = 0.7189`, `RMSE = 0.3230`) on 10,142 anime titles.
3. **[OZON Electronics Marketplace Price Analysis & Prediction](projects/ozon-price-prediction/index.html)** — Multi-category feature engineering and price modeling (Ridge Regression vs. CatBoost, test `R² = 0.7397` on tablets and `0.5415` on laptops) across 16,311 product listings.

## Structure

- `index.html` & `style.css` — Main portfolio website (GitHub Pages)
- `projects/<project-name>/index.html` — Individual project write-ups (Question, Data, Method, Main Result + Key Plot, What I Learned, Teammates & Role)
- `projects/<project-name>/*.ipynb` — Cleaned Jupyter notebooks
- `assets/plots/` — Key result plots exported from project notebooks
