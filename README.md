# CampusConnect MVP

CampusConnect is a student-focused Campus Life Super App prototype. It brings campus events, dining information, a campus map, and student resources together in one responsive website.

## Features in this MVP

- Five connected pages: Home, Events, Dining, Campus Map, and Student Resources.
- Responsive navigation and layout using Bootstrap 5.
- Custom CSS branding and mobile layout adjustments.
- Event search and category filtering.
- Save-event interaction using browser `localStorage`.
- Dining location selector and meal-category filter.
- Open-Meteo API starter integration for current weather.
- Leaflet/OpenStreetMap interactive map with sample campus markers.
- Semantic HTML, labels, accessible navigation, status announcements, and keyboard focus styling.

## Technologies

- HTML5
- CSS3
- Bootstrap 5.3
- JavaScript (ES6)
- Open-Meteo API
- Leaflet and OpenStreetMap

## Run locally

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Run `index.html` with a local development server (for example, the Live Server extension).
4. Internet access is required for Bootstrap, Leaflet, map tiles, and the weather API.

You can also open `index.html` directly, but a local server is recommended for development.

## Deploy to GitHub Pages

1. Create a GitHub repository named `CampusConnect` (or another project name).
2. Add all project files while keeping the folder structure unchanged.
3. Push the `main` branch to GitHub.
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**.
6. Choose the `main` branch and `/ (root)` folder, then save.
7. Wait for GitHub Pages to publish the site and test every page link.

Use relative paths such as `css/style.css` and `js/main.js` so the files work from a GitHub Pages project URL.

## How to use

- Use the navigation bar to move between pages.
- On Events, search by keyword, filter by category, and save sample events.
- On Dining, choose a sample dining location and filter the menu by meal.
- On Campus Map, select a location to move the map to its marker.
- On Home, view live weather if the Open-Meteo request succeeds.

## Important setup before final submission

- Replace sample events, menus, dining hours, and resource links with verified college information.
- Update the latitude and longitude in `js/weather.js` and `js/map.js` to your actual campus.
- Replace sample map markers with accurate campus coordinates.
- If your college has a public events or dining feed, connect it and document the source.
- Test keyboard navigation, color contrast, alt text for any images you add, and the site at mobile, tablet, and desktop widths.
- Check the OpenStreetMap tile usage policy before deploying a high-traffic application.

## Suggested future improvements

- Load campus events from an official calendar API or feed.
- Add dietary/allergen details from an official dining data source.
- Add map directions and accessible location descriptions.
- Add favorites and preferences with `localStorage`.
- Add dark mode and a more detailed accessibility review.

## Suggested commit history

Make separate commits as you complete each milestone. Example commands:

```bash
git add index.html css/style.css
git commit -m "Create homepage layout and responsive styling"

git add events.html dining.html resources.html
git commit -m "Add campus events dining and resources pages"

git add map.html js/
git commit -m "Add map weather and page interactions"
```

The assignment asks for at least three commits for the MVP. Continue committing meaningful changes as you develop the final project.
