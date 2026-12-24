# 🎬 MovieManiac

A React app for browsing popular, top rated and upcoming movies, powered by [The Movie Database (TMDB) API](https://developer.themoviedb.org/).

## ✨ Features

- Three movie sections: **Popular**, **Top Rated** and **Upcoming**
- Filter each section by minimum rating (8+, 7+ or 6+ stars); click the active filter again to clear it
- Sort by release date or rating, in ascending or descending order
- Hover over a poster to see the title, release date, rating and a short description
- Click a movie to open its TMDB page in a new tab
- Navigation bar with smooth scrolling to each section

## 🛠️ Built With

- React
- Vite
- Lodash
- CSS
- TMDB API

## 📁 Project Structure

```
movie-mania/
├── dist/                 # Build output (not uploaded to GitHub)
├── node_modules/         # Installed packages (not uploaded to GitHub)
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   │   └── Montserrat-VariableFont_wght.woff2
│   │   ├── fire.png
│   │   ├── glowing-star.png
│   │   ├── partying-face.png
│   │   └── star.png
│   ├── Components/
│   │   ├── MovieList/
│   │   │   ├── FilterGroup.jsx
│   │   │   ├── MovieCard.jsx
│   │   │   ├── MovieCard.css
│   │   │   ├── MovieList.jsx
│   │   │   └── MovieList.css
│   │   └── NavBar/
│   │       ├── NavBar.jsx
│   │       └── NavBar.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── .env.local            # Your API key (not uploaded to GitHub)
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Deployment
 vercel-[https://movie-maniac-sjq6.vercel.app/]


## 🔮 Future Improvements

- Movie search
- Pagination or "Load more"
- Loading and error states
- Better layout on small screens

## 🙏 Acknowledgements

This product uses the TMDB API but is not endorsed or certified by TMDB.
