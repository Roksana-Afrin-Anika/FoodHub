# 🍽️ FoodHub

A responsive recipe and food ordering web app built with React. Search thousands of recipes, filter by category, view full ingredients and instructions, and add meals to a cart.

**🔗 Live demo:** https://food-hub-pied.vercel.app/

## Screenshots

| Home                          | Meal detail                       | Cart                          |
| ----------------------------- | --------------------------------- | ----------------------------- |
| ![Home](screenshots/home.png) | ![Detail](screenshots/detail.png) | ![Cart](screenshots/cart.png) |

## Features

- Search recipes with debounced input and request cancellation
- Filter by food category
- Meal detail page with ingredients, step-by-step instructions and YouTube link
- Cart with add, remove, quantity control and live total
- Cart saved in localStorage, so it survives a page refresh
- Loading skeletons, error and empty states
- Fully responsive layout (mobile and desktop)

## Tech stack

- React (hooks, functional components)
- React Router (dynamic routes)
- Context API for global cart state
- TheMealDB REST API
- CSS3 (Grid, Flexbox, custom properties)
- Deployed on Vercel

## Run locally

```bash
git clone https://github.com/Roksana-Afrin-Anika/FoodHub.git
cd FoodHub
npm install
npm start
```

## Notes

Recipe data comes from [TheMealDB](https://www.themealdb.com/). Prices are generated demo values, and checkout is a demo with no real payment.

## Author

Roksana Afrin Anika, [GitHub](https://github.com/Roksana-Afrin-Anika)
