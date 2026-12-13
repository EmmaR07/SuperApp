# CampusConnect

## Project description and purpose

CampusConnect is a student-focused Campus Life Super App prototype designed to bring common college-life information together in one easy-to-use website. Instead of visiting several different pages to find campus activities, dining information, buildings, or student support services, users can access those resources through one connected site.

The purpose of this project is to make everyday campus information easier to find and navigate. The current version is a front-end MVP: it demonstrates the layout and interactions for campus life features using sample campus content. Some details, including event listings, dining hours, menus, resource links, and map markers, are examples and should be replaced with verified information before the application is used as an official campus resource.

## Technologies used

| Technology | How it is used |
|---|---|
| HTML5 | Builds the five pages and provides semantic page structure. |
| CSS3 | Provides custom colors, typography, spacing, component styling, and a mobile breakpoint. |
| Bootstrap 5.3.3 | Supplies the responsive grid, navigation collapse, buttons, forms, and layout utilities. |
| JavaScript (ES6) | Adds event search, category filters, saved events, dining filters, map controls, and dynamic weather display. |
| Open-Meteo API | Retrieves current weather information for the configured latitude and longitude. |
| Leaflet 1.9.4 | Creates the interactive map and map markers. |
| OpenStreetMap | Supplies the map tiles displayed through Leaflet. |
| Browser localStorage | Saves event names in the user's browser. |

Bootstrap and Leaflet are loaded from their public CDNs. The weather information is retrieved from the Open-Meteo public API. These features require an internet connection.

## Project structure

```text
CampusConnect/
├── index.html             # Home page and current weather
├── events.html            # Searchable and filterable event examples
├── dining.html            # Dining location and meal filters
├── map.html               # Interactive campus map and location search
├── resources.html         # Student support and campus resource links
├── css/
│   └── style.css          # Custom site styling and responsive adjustments
├── js/
│   ├── main.js            # Shared footer year and saved-event behavior
│   ├── weather.js         # Open-Meteo weather API request
│   ├── events.js          # Event search and category filtering
│   ├── dining.js          # Dining location and meal filtering
│   └── map.js             # Leaflet map, markers, and location search
└── README.md              # Project documentation
```

## Features and how to use them

### 1. Home page

Open `index.html` to view the CampusConnect home page. The navigation bar and feature cards link to the other sections of the site. The weather panel requests current conditions from Open-Meteo and displays the temperature and a readable weather description. If the API request fails, the page displays a fallback message.

### 2. Campus events

Open **Events** from the navigation bar or visit `events.html`.

- Enter a word in the search box to find matching event text.
- Choose a category to narrow the displayed events.
- Select **Save event** to save an event name in the browser's local storage.
- The save button changes to **Saved** after a successful save.

The current event cards are demonstration content, not a live campus event feed.

### 3. Campus dining

Open **Dining** or visit `dining.html`.

- Choose a dining location to display its sample description and hours.
- Choose Breakfast, Lunch, or Dinner to filter the sample menu items.
- Select **All meals** to display every sample meal again.

Dining locations, hours, and menu information are placeholders and should be checked against official campus dining information.

### 4. Campus map

Open **Campus Map** or visit `map.html`.

- Use the location search field to filter the list of campus locations.
- Select a location to center the map on its marker and open the marker popup.
- Zoom and pan around the map using Leaflet's map controls.

The current map center and markers are sample coordinates near Newberry, South Carolina. Update them to accurate campus coordinates before relying on the map for navigation.

### 5. Student resources

Open **Resources** or visit `resources.html` to see example categories for academic support, technology help, student services, and campus safety. The links are placeholders and must be replaced with official, verified resource URLs.

## Setup and run locally

### Option A: Visual Studio Code Live Server

1. Download or clone this repository.
2. Open the `CampusConnect` project folder in Visual Studio Code.
3. If needed, install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The site should open in your browser. Use the navigation bar to move between pages.

### Option B: Python local server

If Python 3 is installed:

1. Open Terminal.
2. Change directory to the project folder:
   ```bash
   cd path/to/CampusConnect
   ```
3. Start a local web server:
   ```bash
   python3 -m http.server 8000
   ```
4. Open `http://localhost:8000` in your browser.

No backend server or package installation is required for this static front-end MVP. Internet access is needed for Bootstrap, Leaflet, OpenStreetMap tiles, and the Open-Meteo API.

## Deployment to GitHub Pages

This project is a static HTML, CSS, and JavaScript website, so it can be hosted using GitHub Pages.

1. Push the project files to the `main` branch of the GitHub repository.
2. Open the repository on GitHub: <https://github.com/EmmaR07/SuperApp>.
3. Select **Settings**.
4. Select **Pages** in the left sidebar.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and the `/ (root)` folder.
7. Save the settings and wait for GitHub Pages to finish publishing.
8. Open the published Pages URL shown in the Pages settings.
9. Test all five pages and confirm that navigation, CSS, JavaScript, weather, and map resources load correctly.

Keep the folder names and relative paths (`css/style.css` and `js/main.js`, for example) unchanged unless you also update the links in the HTML files. GitHub Pages is case-sensitive, so file and folder names must match exactly.

## Accessibility and responsive design

The pages use semantic landmarks such as `nav`, `main`, `header`, `section`, `article`, and `footer`. Form controls have associated labels, the current navigation page is identified, and dynamic status text uses live-region attributes. Decorative emoji are hidden from assistive technology where appropriate, and custom CSS provides a visible keyboard-focus outline.

Bootstrap's responsive grid and the custom CSS media query help the layout adapt to different screen sizes. Before submission, test the published site at desktop, tablet, and mobile widths using browser developer tools. Also test keyboard-only navigation, heading order, link text, image alternative text if images are added, and color contrast.

## Known limitations and content to update

- Event listings are sample cards and are not connected to an official campus calendar.
- Dining locations, hours, and menu entries are sample content.
- Student resource links are placeholders.
- The weather API and map use starter coordinates near Newberry, South Carolina; confirm and update the coordinates for the intended campus.
- The map markers are sample locations and are not verified building locations.
- Saved events are stored only in the current browser's local storage; they are not synced between devices or user accounts.
- The weather panel requires an internet connection and a successful API response.

## Potential future improvements

1. Connect the Events page to an official campus calendar API or approved event feed.
2. Retrieve dining locations, menus, hours, and allergen information from an official dining data source.
3. Replace the example map markers with verified campus building coordinates and add directions.
4. Add resource links that point to official college departments and support services.
5. Add user accounts and cloud-based saved events so preferences can be accessed across devices.
6. Add filters for event date, location, and accessibility information.
7. Add a more comprehensive accessibility review, including screen-reader and color-contrast testing.
8. Add automated checks for broken links and missing resources.

## Suggested Git commit milestones

Use separate commits for meaningful development stages. For example:

```bash
git add index.html css/style.css
git commit -m "Build CampusConnect homepage and responsive styles"

git add events.html dining.html resources.html js/events.js js/dining.js
git commit -m "Add events dining and student resource pages"

git add map.html js/map.js js/weather.js js/main.js README.md
git commit -m "Add interactive map weather and project documentation"
```

These are example commit commands; run them in your own local clone and push the commits to GitHub.
