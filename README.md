# CookBot AI

CookBot AI is a Pakistani recipe website built with HTML, CSS, and vanilla JavaScript. Browse recipes, view cooking details, save favorites in your browser, and ask the recipe assistant questions answered from the local recipe collection.

## Project structure

```text
CookBot AI/
├── backend/
│   └── app.py              # Basic Flask status and test routes
├── frontend/
│   ├── assets/             # CookBot logo
│   ├── chatbot.html        # Recipe chatbot page
│   ├── explore.html        # Recipe browsing and filters
│   ├── favorites.html      # Locally saved recipes
│   ├── index.html          # Home page
│   ├── recipe.html         # Recipe details
│   ├── recipes.js          # Shared display data
│   ├── recipes.json        # Chatbot recipe data
│   ├── script.js           # Frontend interactions
│   └── style.css           # Shared responsive styles
├── requirements.txt
└── README.md
```

## Run the website

The chatbot loads `recipes.json` with `fetch`, so serve the frontend over HTTP instead of opening the HTML files directly.

### Visual Studio Code Live Server

1. Open the `frontend` folder in Visual Studio Code.
2. Start Live Server from `index.html`.
3. Use the local address opened by Live Server.

### Python static server

From the project root, run:

```powershell
python -m http.server 8000 --directory frontend
```

Then open `http://localhost:8000` in a browser.

Favorites are stored in browser `localStorage`. The chatbot uses the local sample recipe data; it does not connect to an external AI service.

Screenshots

Home Page

![CookBot AI Home Page](screenshots/home.png)

Explore Recipes

![Explore Recipes](screenshots/explore.png)

CookBot Chat

![CookBot Chat](screenshots/chatbot.png)

My Favorites

![My Favorites](screenshots/favorites.png)

## Current scope

This is a learning and portfolio project. It currently uses local sample data and browser storage; it does not include a database, user accounts, or a live AI integration.

Author
 Developed by Amina kiani