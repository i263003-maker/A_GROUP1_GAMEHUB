# Antigravity Conversation 3

Conversation ID: .system_generated

---

## User

I am a first-semester Software Engineering student working on my FAST NUCES CL1000 website project.

I want you to develop my RATING HUB website using HTML5, CSS3, and vanilla JavaScript.

IMPORTANT: I want ALL THREE technologies (HTML, CSS, and JavaScript) in ONE SINGLE FILE named index.html. Put CSS inside a <style> tag in the HTML head and JavaScript inside a <script> tag before the closing body tag. Do not create separate CSS or JavaScript files.

PROJECT NAME:
RATING HUB

TAGLINE:
PLAY MORE. CHOOSE BETTER.

WEBSITE PURPOSE:
A gaming discovery and rating website where users can explore games, view ratings, search games, and save their favourite games to a wishlist.

DESIGN AND BRANDING:

1. Use a modern gaming-inspired design.
2. Main colours:
   - Dark navy: #071B3A
   - Secondary navy: #102B52
   - Orange: #FF7900
   - White: #FFFFFF
3. The default appearance should be dark mode.
4. Add a working dark/light mode toggle.
5. Use my existing logo from images/logo.png.
6. Use orange for buttons, highlights, ratings, and interactive elements.
7. Make the website visually attractive, clean, modern, and professional.
8. Make it fully responsive for desktop, tablet, and mobile screens.

HEADER AND NAVIGATION:

Create a navigation bar containing my RATING HUB logo and a three-dot menu icon (⋯).

When the user clicks the three-dot icon:
- A side navigation panel should slide in from the right.
- Include a close button.
- Include a dark/light theme toggle.
- Close the menu when the user clicks outside it.
- Close the menu when the Escape key is pressed.

Navigation links:
1. Home
2. Top Rated Games
3. Compare Ratings
4. Wishlist
5. Search More
6. Account & Profile

The following pages belong to other group members, so keep them as links and do not build them:
- Top Rated Games
- Compare Ratings
- Search More
- Account & Profile

HOMEPAGE:

Create an attractive hero section with:
- Heading: PLAY MORE. CHOOSE BETTER.
- A short introduction to RATING HUB.
- An Explore Games button.
- A Top Rated button.
- A gaming-themed background image with a dark overlay.

SEARCH:

Add a search bar that allows users to search games by name.

GAME CARDS:

Display four game cards:
1. Minecraft
2. Grand Theft Auto V
3. Red Dead Redemption 2
4. God of War

Each card should contain:
- Game cover image.
- Game name.
- Genre.
- Rating out of 5.
- Wishlist button represented by a heart icon.

WISHLIST:

Create a Wishlist view within the same index.html file.

Requirements:
- Users can add games to their wishlist.
- Users can remove games from their wishlist.
- Saved games should appear in the Wishlist view.
- Show an attractive empty-state message when the wishlist is empty.
- Save wishlist information using localStorage.
- Wishlist data must remain available after refreshing the page.
- The heart icon should visually indicate whether a game is saved.

DARK AND LIGHT MODE:

- Dark mode should be the default.
- Users should be able to switch to light mode.
- Theme preference must persist using localStorage.
- The selected theme must remain consistent when switching between Home and Wishlist.

FOOTER:

Add a footer containing:
- RATING HUB
- PLAY MORE. CHOOSE BETTER.
- Copyright information.

TECHNICAL REQUIREMENTS:

1. Use HTML5, CSS3, and vanilla JavaScript only.
2. Do not use React, Vue, Angular, or JavaScript frameworks.
3. Do not use Bootstrap or other external frontend frameworks.
4. Use semantic HTML elements wherever appropriate.
5. Use CSS variables for colours and theme management.
6. Use localStorage for wishlist and theme persistence.
7. Use meaningful variable and function names.
8. Add comments to explain important sections.
9. Handle empty search results and empty wishlist states.
10. Ensure all buttons and interactive elements actually work.
11. Avoid unnecessary complexity.

VERY IMPORTANT FOR MY LEARNING:

I am a beginner in programming and will have to explain this project during my university viva.

Therefore:
- Keep the code understandable for a first-semester student.
- Do not use unnecessarily advanced programming techniques.
- Do not write overly complicated or compressed code.
- Use clear function names and straightforward logic.
- Add comments explaining important HTML, CSS, and JavaScript sections.
- After generating the code, explain the HTML structure, CSS styling, JavaScript functions, localStorage implementation, and how the different features work.
- Identify the important parts of the code that I should understand for my viva.

FINAL INSTRUCTIONS:

1. Create the complete website in one index.html file.
2. Do not overwrite or modify other group members' files.
3. Do not change my existing project folder structure.
4. Keep all image references compatible with my existing images folder.
5. Test the website for errors and fix any broken functionality.
6. Make sure the navigation, search, wishlist, and theme toggle work correctly.
7. Show me the final code and explain how to run it locally.
8. Do not claim that something has been tested unless you actually tested it.
and tgis is the logo as well


<USER_SETTINGS_CHANGE>
The user changed setting `Model Selection` from None to Gemini 4 Hydrogen (High). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
</USER_SETTINGS_CHANGE>

## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity

Running a headless Microsoft Edge check on `index.html` to verify the rendered DOM and script execution; waiting for it to finish.

## Antigravity



## Antigravity



## Antigravity

I have created your single-file **RATING HUB** website in [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) without touching any existing files in other folders or creating separate CSS/JS files.

> **Important Note About Your Existing Project Folder:**
> Because there is no active workspace open here, I saved the file inside a new scratch folder at `C:\Users\itach\.gemini\antigravity\scratch\rating-hub-singlefile\index.html`. Copy this `index.html` into your existing project folder (right next to your `images/` folder and your group members' HTML files), and make sure the game image paths in the `games` array (`images/minecraft.jpg`, `images/gta5.jpg`, `images/rdr2.jpg`, `images/god-of-war.jpg`, and `images/hero-bg.jpg`) and teammate page links (`top-rated.html`, `compare.html`, `search.html`, `profile.html`) match the exact filenames in your folder.

---

## Final Code (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RATING HUB — Play More. Choose Better.</title>

  <style>
    /* =========================================================
       1. CSS VARIABLES (THEME & BRANDING COLOURS)
       Dark Mode is the default theme inside :root.
       Light Mode overrides these variables when body has .light-mode
       ========================================================= */
    :root {
      --bg-primary: #071B3A;          /* Main Dark Navy */
      --bg-secondary: #102B52;        /* Secondary Navy for cards & panels */
      --bg-header: rgba(7, 27, 58, 0.95);
      --bg-input: #0a2247;
      --accent-orange: #FF7900;       /* Brand Orange */
      --accent-orange-hover: #ff912e;
      --text-primary: #FFFFFF;        /* White text in dark mode */
      --text-secondary: #CBD5E1;
      --border-color: rgba(255, 255, 255, 0.14);
      --card-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
      --overlay-color: rgba(0, 0, 0, 0.6);
    }

    /* Light Mode colour variables */
    body.light-mode {
      --bg-primary: #F2F5FA;
      --bg-secondary: #FFFFFF;
      --bg-header: rgba(255, 255, 255, 0.96);
      --bg-input: #FFFFFF;
      --accent-orange: #FF7900;
      --accent-orange-hover: #e06800;
      --text-primary: #071B3A;        /* Dark Navy text in light mode */
      --text-secondary: #334E73;
      --border-color: rgba(7, 27, 58, 0.14);
      --card-shadow: 0 8px 20px rgba(7, 27, 58, 0.10);
      --overlay-color: rgba(7, 27, 58, 0.45);
    }

    /* =========================================================
       2. GLOBAL RESET & BASE STYLES
       ========================================================= */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      background-color: var(--bg-primary);
      color: var(--text-primary);
      line-height: 1.6;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      transition: background-color 0.25s ease, color 0.25s ease;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button {
      font-family: inherit;
      cursor: pointer;
    }

    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Helper class used by JavaScript to hide/show sections */
    .hidden {
      display: none !important;
    }

    /* =========================================================
       3. HEADER & NAVIGATION BAR
       ========================================================= */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--bg-header);
      border-bottom: 2px solid var(--accent-orange);
      backdrop-filter: blur(8px);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 74px;
    }

    /* Logo + Brand Name */
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 800;
      font-size: 1.35rem;
      letter-spacing: 0.05em;
    }

    .brand-logo {
      height: 46px;
      width: auto;
      object-fit: contain;
      display: block;
    }

    .brand-name span {
      color: var(--accent-orange);
    }

    /* Three-dot menu icon button (⋯) */
    .menu-trigger {
      background-color: var(--bg-secondary);
      color: var(--text-primary);
      border: 1px solid var(--border-color);
      border-radius: 10px;
      width: 46px;
      height: 46px;
      font-size: 1.5rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
    }

    .menu-trigger:hover,
    .menu-trigger:focus-visible {
      border-color: var(--accent-orange);
      color: var(--accent-orange);
      transform: translateY(-1px);
      outline: none;
    }

    /* =========================================================
       4. SLIDE-IN SIDE NAVIGATION PANEL (FROM THE RIGHT)
       ========================================================= */
    .menu-overlay {
      position: fixed;
      inset: 0;
      background-color: var(--overlay-color);
      z-index: 190;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.25s ease, visibility 0.25s ease;
    }

    .menu-overlay.open {
      opacity: 1;
      visibility: visible;
    }

    .side-drawer {
      position: fixed;
      top: 0;
      right: 0;
      height: 100vh;
      width: 310px;
      max-width: 85vw;
      background-color: var(--bg-secondary);
      color: var(--text-primary);
      border-left: 3px solid var(--accent-orange);
      box-shadow: -8px 0 30px rgba(0, 0, 0, 0.45);
      z-index: 200;
      padding: 24px 20px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      transform: translateX(100%); /* Hidden off-screen to the right */
      transition: transform 0.3s ease;
      overflow-y: auto;
    }

    .side-drawer.open {
      transform: translateX(0);    /* Slides in when .open is added */
    }

    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border-color);
    }

    .drawer-title {
      font-size: 1.1rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: var(--accent-orange);
    }

    .close-btn {
      background: transparent;
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      width: 36px;
      height: 36px;
      border-radius: 8px;
      font-size: 1.4rem;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .close-btn:hover {
      background-color: var(--accent-orange);
      border-color: var(--accent-orange);
      color: #FFFFFF;
    }

    /* Dark / Light Theme Toggle inside the side drawer */
    .theme-toggle-btn {
      width: 100%;
      padding: 12px 14px;
      border-radius: 10px;
      border: 1px solid var(--accent-orange);
      background-color: var(--bg-primary);
      color: var(--text-primary);
      font-weight: 600;
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      transition: background-color 0.2s ease, color 0.2s ease;
    }

    .theme-toggle-btn:hover {
      background-color: var(--accent-orange);
      color: #FFFFFF;
    }

    /* Navigation Links List */
    .nav-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .nav-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 12px 14px;
      border-radius: 10px;
      font-weight: 600;
      font-size: 0.98rem;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-primary);
      text-align: left;
      transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
    }

    .nav-link:hover {
      background-color: rgba(255, 121, 0, 0.14);
      border-color: var(--accent-orange);
    }

    .nav-link.active {
      background-color: var(--accent-orange);
      color: #FFFFFF;
    }

    .wishlist-badge {
      background-color: rgba(255, 255, 255, 0.2);
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 700;
    }

    /* =========================================================
       5. HERO SECTION
       Always keeps dark overlay + white text for readability
       ========================================================= */
    main {
      flex: 1;
    }

    .hero {
      position: relative;
      padding: 90px 20px;
      text-align: center;
      color: #FFFFFF;
      background-color: #071B3A;
      /* Dark overlay + gaming background image (with gradient fallback if image is missing) */
      background-image:
        linear-gradient(135deg, rgba(7, 27, 58, 0.86), rgba(16, 43, 82, 0.82)),
        url("images/hero-bg.jpg"),
        radial-gradient(circle at top right, #1b4482, #071B3A);
      background-size: cover;
      background-position: center;
      border-bottom: 1px solid var(--border-color);
    }

    .hero-content {
      max-width: 760px;
      margin: 0 auto;
    }

    .hero-tag {
      display: inline-block;
      background-color: rgba(255, 121, 0, 0.18);
      border: 1px solid var(--accent-orange);
      color: #FF7900;
      font-weight: 700;
      font-size: 0.85rem;
      letter-spacing: 0.12em;
      padding: 6px 14px;
      border-radius: 999px;
      margin-bottom: 18px;
    }

    .hero h1 {
      font-size: clamp(2rem, 5vw, 3.2rem);
      font-weight: 900;
      letter-spacing: 0.03em;
      line-height: 1.15;
      margin-bottom: 16px;
      color: #FFFFFF;
    }

    .hero p {
      font-size: 1.08rem;
      color: #E2E8F0;
      margin-bottom: 30px;
    }

    .hero-buttons {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 14px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 26px;
      border-radius: 10px;
      font-weight: 700;
      font-size: 0.98rem;
      border: 2px solid transparent;
      transition: background-color 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
    }

    .btn:hover {
      transform: translateY(-2px);
    }

    .btn-primary {
      background-color: var(--accent-orange);
      color: #FFFFFF;
    }

    .btn-primary:hover {
      background-color: var(--accent-orange-hover);
    }

    .btn-outline {
      background-color: transparent;
      border-color: #FFFFFF;
      color: #FFFFFF;
    }

    .btn-outline:hover {
      border-color: var(--accent-orange);
      background-color: rgba(255, 121, 0, 0.15);
    }

    /* =========================================================
       6. SEARCH BAR & GAMES SECTION
       ========================================================= */
    .section {
      padding: 56px 0;
    }

    .section-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 26px;
    }

    .section-title {
      font-size: 1.8rem;
      font-weight: 800;
    }

    .section-title span {
      color: var(--accent-orange);
    }

    .section-subtitle {
      color: var(--text-secondary);
      font-size: 0.96rem;
      margin-top: 4px;
    }

    /* Search Bar */
    .search-wrapper {
      display: flex;
      gap: 10px;
      margin-bottom: 32px;
      max-width: 540px;
    }

    .search-input {
      flex: 1;
      padding: 13px 16px;
      border-radius: 10px;
      border: 2px solid var(--border-color);
      background-color: var(--bg-input);
      color: var(--text-primary);
      font-size: 1rem;
      transition: border-color 0.2s ease;
    }

    .search-input::placeholder {
      color: var(--text-secondary);
      opacity: 0.8;
    }

    .search-input:focus {
      outline: none;
      border-color: var(--accent-orange);
    }

    .clear-search-btn {
      padding: 0 18px;
      border-radius: 10px;
      border: 1px solid var(--border-color);
      background-color: var(--bg-secondary);
      color: var(--text-primary);
      font-weight: 600;
    }

    .clear-search-btn:hover {
      border-color: var(--accent-orange);
      color: var(--accent-orange);
    }

    /* =========================================================
       7. GAME CARDS GRID (4 CARDS RESPONSIVE)
       ========================================================= */
    .games-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 22px;
    }

    .game-card {
      background-color: var(--bg-secondary);
      border: 1px solid var(--border-color);
      border-radius: 14px;
      overflow: hidden;
      box-shadow: var(--card-shadow);
      display: flex;
      flex-direction: column;
      transition: transform 0.22s ease, border-color 0.22s ease;
    }

    .game-card:hover {
      transform: translateY(-5px);
      border-color: var(--accent-orange);
    }

    /* Image container with navy-orange gradient fallback */
    .card-image-box {
      position: relative;
      height: 200px;
      background: linear-gradient(135deg, #071B3A, #102B52 65%, #FF7900);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .card-image-fallback {
      color: rgba(255, 255, 255, 0.85);
      font-weight: 800;
      font-size: 1.05rem;
      text-align: center;
      padding: 16px;
      letter-spacing: 0.04em;
    }

    .card-image {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .card-body {
      padding: 18px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .game-genre {
      display: inline-block;
      align-self: flex-start;
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--accent-orange);
      background-color: rgba(255, 121, 0, 0.14);
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 10px;
    }

    .game-title {
      font-size: 1.15rem;
      font-weight: 700;
      margin-bottom: 16px;
      color: var(--text-primary);
    }

    .card-footer {
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Rating display in Orange */
    .game-rating {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 800;
      font-size: 1rem;
      color: var(--accent-orange);
    }

    /* Heart Wishlist Button */
    .wishlist-btn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 2px solid var(--border-color);
      background-color: var(--bg-primary);
      color: var(--text-secondary);
      font-size: 1.25rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .wishlist-btn:hover {
      border-color: var(--accent-orange);
      color: var(--accent-orange);
      transform: scale(1.06);
    }

    /* Visual state when the game IS saved in Wishlist */
    .wishlist-btn.saved {
      background-color: var(--accent-orange);
      border-color: var(--accent-orange);
      color: #FFFFFF;
    }

    /* =========================================================
       8. EMPTY STATES (SEARCH & WISHLIST)
       ========================================================= */
    .empty-state {
      background-color: var(--bg-secondary);
      border: 2px dashed var(--border-color);
      border-radius: 16px;
      padding: 50px 24px;
      text-align: center;
      max-width: 560px;
      margin: 24px auto 0;
    }

    .empty-icon {
      font-size: 2.8rem;
      color: var(--accent-orange);
      margin-bottom: 12px;
    }

    .empty-state h3 {
      font-size: 1.35rem;
      margin-bottom: 8px;
    }

    .empty-state p {
      color: var(--text-secondary);
      margin-bottom: 22px;
    }

    /* =========================================================
       9. FOOTER
       ========================================================= */
    .site-footer {
      background-color: var(--bg-secondary);
      border-top: 2px solid var(--accent-orange);
      padding: 28px 20px;
      text-align: center;
    }

    .footer-brand {
      font-size: 1.2rem;
      font-weight: 800;
      letter-spacing: 0.05em;
    }

    .footer-brand span {
      color: var(--accent-orange);
    }

    .footer-tagline {
      color: var(--accent-orange);
      font-weight: 700;
      font-size: 0.9rem;
      letter-spacing: 0.08em;
      margin: 6px 0;
    }

    .footer-copy {
      color: var(--text-secondary);
      font-size: 0.85rem;
    }

    /* =========================================================
       10. RESPONSIVE MEDIA QUERIES (TABLET & MOBILE)
       ========================================================= */
    @media (max-width: 1024px) {
      .games-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .games-grid {
        grid-template-columns: 1fr;
      }

      .hero {
        padding: 64px 16px;
      }

      .search-wrapper {
        flex-direction: column;
      }

      .clear-search-btn {
        padding: 11px;
      }
    }
  </style>
</head>
<body>
  <!-- =========================================================
       HEADER SECTION (Logo + Three-Dot Menu Button)
       ========================================================= -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="#home" class="brand" id="brandLogoLink" aria-label="RATING HUB Home">
        <img
          src="images/logo.png"
          alt="RATING HUB Logo"
          class="brand-logo"
          onerror="this.style.display='none'"
        />
        <span class="brand-name">RATING <span>HUB</span></span>
      </a>

      <button
        type="button"
        class="menu-trigger"
        id="openMenuBtn"
        aria-label="Open navigation menu"
        aria-expanded="false"
        aria-controls="sideDrawer"
      >
        &#8943;
      </button>
    </div>
  </header>

  <!-- =========================================================
       SLIDE-IN SIDE NAVIGATION PANEL
       ========================================================= -->
  <div class="menu-overlay" id="menuOverlay"></div>

  <aside class="side-drawer" id="sideDrawer" aria-hidden="true">
    <div class="drawer-header">
      <span class="drawer-title">MENU</span>
      <button
        type="button"
        class="close-btn"
        id="closeMenuBtn"
        aria-label="Close navigation menu"
      >
        &times;
      </button>
    </div>

    <!-- Dark / Light Mode Toggle Button -->
    <button type="button" class="theme-toggle-btn" id="themeToggleBtn">
      <span id="themeToggleText">Switch to Light Mode</span>
      <span id="themeToggleIcon">&#9728;</span>
    </button>

    <!-- Navigation Links (Teammates' pages are kept as links) -->
    <nav aria-label="Main Navigation">
      <ul class="nav-list">
        <li>
          <button type="button" class="nav-link active" id="navHomeBtn">
            <span>Home</span>
          </button>
        </li>
        <li>
          <!-- Update href if your group member used a different file name -->
          <a href="top-rated.html" class="nav-link">
            <span>Top Rated Games</span>
          </a>
        </li>
        <li>
          <a href="compare.html" class="nav-link">
            <span>Compare Ratings</span>
          </a>
        </li>
        <li>
          <button type="button" class="nav-link" id="navWishlistBtn">
            <span>Wishlist</span>
            <span class="wishlist-badge" id="wishlistCountBadge">0</span>
          </button>
        </li>
        <li>
          <a href="search.html" class="nav-link">
            <span>Search More</span>
          </a>
        </li>
        <li>
          <a href="profile.html" class="nav-link">
            <span>Account &amp; Profile</span>
          </a>
        </li>
      </ul>
    </nav>
  </aside>

  <!-- =========================================================
       MAIN CONTENT AREA (CONTAINS HOME VIEW & WISHLIST VIEW)
       ========================================================= -->
  <main>
    <!-- ==================== HOME VIEW ==================== -->
    <div id="homeView">
      <!-- Hero Section -->
      <section class="hero" id="home">
        <div class="hero-content">
          <span class="hero-tag">RATING HUB</span>
          <h1>PLAY MORE. CHOOSE BETTER.</h1>
          <p>
            Discover top PC and console titles, compare trusted game ratings out of 5,
            search your favourites instantly, and build your personal gaming wishlist.
          </p>
          <div class="hero-buttons">
            <a href="#gamesSection" class="btn btn-primary">Explore Games</a>
            <a href="top-rated.html" class="btn btn-outline">Top Rated</a>
          </div>
        </div>
      </section>

      <!-- Search & Featured Games Section -->
      <section class="section" id="gamesSection">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Featured <span>Games</span></h2>
              <p class="section-subtitle">
                Search by title or click the heart icon to save games to your wishlist.
              </p>
            </div>
          </div>

          <!-- Search Bar -->
          <div class="search-wrapper">
            <input
              type="search"
              id="searchInput"
              class="search-input"
              placeholder="Search games by name (e.g. Minecraft, God of War)..."
              aria-label="Search games by name"
            />
            <button type="button" id="clearSearchBtn" class="clear-search-btn">
              Clear
            </button>
          </div>

          <!-- 4 Game Cards Container (Rendered by JavaScript) -->
          <div class="games-grid" id="gamesGrid"></div>

          <!-- Empty Search Results State -->
          <div class="empty-state hidden" id="emptySearchState">
            <div class="empty-icon">&#128269;</div>
            <h3>No Games Found</h3>
            <p>
              We could not find any game matching your search. Try another title or reset the search bar.
            </p>
            <button type="button" class="btn btn-primary" id="resetSearchBtn">
              Show All Games
            </button>
          </div>
        </div>
      </section>
    </div>

    <!-- ==================== WISHLIST VIEW ==================== -->
    <section class="section hidden" id="wishlistView">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">My <span>Wishlist</span></h2>
            <p class="section-subtitle" id="wishlistSubtitle">
              Your saved games are stored automatically in your browser.
            </p>
          </div>
          <button type="button" class="btn btn-primary" id="backToHomeBtn">
            Back to Home
          </button>
        </div>

        <!-- Saved Games Container (Rendered by JavaScript) -->
        <div class="games-grid" id="wishlistGrid"></div>

        <!-- Empty Wishlist State -->
        <div class="empty-state hidden" id="emptyWishlistState">
          <div class="empty-icon">&#9825;</div>
          <h3>Your Wishlist is Empty</h3>
          <p>
            You have not saved any games yet. Browse the featured games and click the
            heart button to add your favourites here.
          </p>
          <button type="button" class="btn btn-primary" id="exploreFromWishlistBtn">
            Explore Games
          </button>
        </div>
      </div>
    </section>
  </main>

  <!-- =========================================================
       FOOTER SECTION
       ========================================================= -->
  <footer class="site-footer">
    <div class="container">
      <p class="footer-brand">RATING <span>HUB</span></p>
      <p class="footer-tagline">PLAY MORE. CHOOSE BETTER.</p>
      <p class="footer-copy">&copy; 2026 RATING HUB. All rights reserved.</p>
    </div>
  </footer>

  <!-- =========================================================
       VANILLA JAVASCRIPT (DATA, NAVIGATION, SEARCH, WISHLIST, THEME)
       ========================================================= -->
  <script>
    // ---------------------------------------------------------
    // 1. GAME DATA ARRAY
    // Update the "image" path if your images folder uses different filenames.
    // ---------------------------------------------------------
    const games = [
      {
        id: "minecraft",
        name: "Minecraft",
        genre: "Sandbox / Survival",
        rating: 4.8,
        image: "images/minecraft.jpg"
      },
      {
        id: "gta-v",
        name: "Grand Theft Auto V",
        genre: "Action-Adventure",
        rating: 4.7,
        image: "images/gta5.jpg"
      },
      {
        id: "rdr-2",
        name: "Red Dead Redemption 2",
        genre: "Action-Adventure",
        rating: 4.9,
        image: "images/rdr2.jpg"
      },
      {
        id: "god-of-war",
        name: "God of War",
        genre: "Action RPG",
        rating: 4.9,
        image: "images/god-of-war.jpg"
      }
    ];

    // Keys used to save data in browser localStorage
    const WISHLIST_STORAGE_KEY = "ratinghub_wishlist";
    const THEME_STORAGE_KEY = "ratinghub_theme";

    // ---------------------------------------------------------
    // 2. SELECTING IMPORTANT HTML ELEMENTS
    // ---------------------------------------------------------
    const openMenuBtn = document.getElementById("openMenuBtn");
    const closeMenuBtn = document.getElementById("closeMenuBtn");
    const sideDrawer = document.getElementById("sideDrawer");
    const menuOverlay = document.getElementById("menuOverlay");

    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeToggleText = document.getElementById("themeToggleText");
    const themeToggleIcon = document.getElementById("themeToggleIcon");

    const brandLogoLink = document.getElementById("brandLogoLink");
    const navHomeBtn = document.getElementById("navHomeBtn");
    const navWishlistBtn = document.getElementById("navWishlistBtn");
    const wishlistCountBadge = document.getElementById("wishlistCountBadge");

    const homeView = document.getElementById("homeView");
    const wishlistView = document.getElementById("wishlistView");
    const backToHomeBtn = document.getElementById("backToHomeBtn");
    const exploreFromWishlistBtn = document.getElementById("exploreFromWishlistBtn");

    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const resetSearchBtn = document.getElementById("resetSearchBtn");

    const gamesGrid = document.getElementById("gamesGrid");
    const emptySearchState = document.getElementById("emptySearchState");
    const wishlistGrid = document.getElementById("wishlistGrid");
    const emptyWishlistState = document.getElementById("emptyWishlistState");
    const wishlistSubtitle = document.getElementById("wishlistSubtitle");

    // ---------------------------------------------------------
    // 3. WISHLIST LOCALSTORAGE FUNCTIONS
    // ---------------------------------------------------------
    // Reads the saved game IDs array from localStorage
    function getWishlist() {
      const savedData = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!savedData) {
        return [];
      }
      try {
        return JSON.parse(savedData);
      } catch (error) {
        return [];
      }
    }

    // Saves the updated array of game IDs into localStorage
    function saveWishlist(wishlistIds) {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    }

    // Checks whether a specific game is currently in the wishlist
    function isGameInWishlist(gameId) {
      const wishlist = getWishlist();
      return wishlist.includes(gameId);
    }

    // Adds a game if not saved, or removes it if already saved
    function toggleWishlist(gameId) {
      let wishlist = getWishlist();

      if (wishlist.includes(gameId)) {
        wishlist = wishlist.filter(function (id) {
          return id !== gameId;
        });
      } else {
        wishlist.push(gameId);
      }

      saveWishlist(wishlist);
      updateWishlistBadge();

      // Re-render both views so heart icons and wishlist cards stay in sync
      renderGames(searchInput.value);
      renderWishlist();
    }

    // Updates the number shown next to "Wishlist" in the side menu
    function updateWishlistBadge() {
      const count = getWishlist().length;
      wishlistCountBadge.textContent = count;
    }

    // ---------------------------------------------------------
    // 4. BUILDING & RENDERING GAME CARDS
    // ---------------------------------------------------------
    // Creates the HTML card element for a single game object
    function createGameCard(game) {
      const saved = isGameInWishlist(game.id);
      const heartSymbol = saved ? "&#9829;" : "&#9825;"; // Filled heart ♥ vs outline ♡
      const savedClass = saved ? "saved" : "";
      const buttonLabel = saved ? "Remove from wishlist" : "Add to wishlist";

      const card = document.createElement("article");
      card.className = "game-card";

      card.innerHTML = `
        <div class="card-image-box">
          <span class="card-image-fallback">${game.name}</span>
          <img
            src="${game.image}"
            alt="${game.name} cover"
            class="card-image"
            onerror="this.style.display='none'"
          />
        </div>
        <div class="card-body">
          <span class="game-genre">${game.genre}</span>
          <h3 class="game-title">${game.name}</h3>
          <div class="card-footer">
            <span class="game-rating">&#9733; ${game.rating.toFixed(1)} / 5</span>
            <button
              type="button"
              class="wishlist-btn ${savedClass}"
              aria-label="${buttonLabel}"
              aria-pressed="${saved}"
              title="${buttonLabel}"
            >
              ${heartSymbol}
            </button>
          </div>
        </div>
      `;

      // Attach click event to the heart button inside this card
      const heartBtn = card.querySelector(".wishlist-btn");
      heartBtn.addEventListener("click", function () {
        toggleWishlist(game.id);
      });

      return card;
    }

    // Renders filtered games on the Home page
    function renderGames(searchText) {
      const query = (searchText || "").trim().toLowerCase();
      gamesGrid.innerHTML = "";

      const matchingGames = games.filter(function (game) {
        return game.name.toLowerCase().includes(query);
      });

      if (matchingGames.length === 0) {
        emptySearchState.classList.remove("hidden");
      } else {
        emptySearchState.classList.add("hidden");
        matchingGames.forEach(function (game) {
          gamesGrid.appendChild(createGameCard(game));
        });
      }
    }

    // Renders saved games inside the Wishlist view
    function renderWishlist() {
      const wishlistIds = getWishlist();
      wishlistGrid.innerHTML = "";

      const savedGames = games.filter(function (game) {
        return wishlistIds.includes(game.id);
      });

      if (savedGames.length === 0) {
        emptyWishlistState.classList.remove("hidden");
        wishlistSubtitle.textContent = "0 games saved in your wishlist.";
      } else {
        emptyWishlistState.classList.add("hidden");
        const word = savedGames.length === 1 ? "game" : "games";
        wishlistSubtitle.textContent = savedGames.length + " " + word + " saved in your wishlist.";

        savedGames.forEach(function (game) {
          wishlistGrid.appendChild(createGameCard(game));
        });
      }
    }

    // ---------------------------------------------------------
    // 5. SWITCHING BETWEEN HOME AND WISHLIST VIEWS
    // ---------------------------------------------------------
    function showView(viewName) {
      if (viewName === "wishlist") {
        homeView.classList.add("hidden");
        wishlistView.classList.remove("hidden");
        navHomeBtn.classList.remove("active");
        navWishlistBtn.classList.add("active");
        renderWishlist();
      } else {
        wishlistView.classList.add("hidden");
        homeView.classList.remove("hidden");
        navWishlistBtn.classList.remove("active");
        navHomeBtn.classList.add("active");
        renderGames(searchInput.value);
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
      closeMenu();
    }

    // ---------------------------------------------------------
    // 6. SIDE NAVIGATION MENU CONTROLS
    // ---------------------------------------------------------
    function openMenu() {
      sideDrawer.classList.add("open");
      menuOverlay.classList.add("open");
      sideDrawer.setAttribute("aria-hidden", "false");
      openMenuBtn.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      sideDrawer.classList.remove("open");
      menuOverlay.classList.remove("open");
      sideDrawer.setAttribute("aria-hidden", "true");
      openMenuBtn.setAttribute("aria-expanded", "false");
    }

    // Open menu when clicking the three-dot button
    openMenuBtn.addEventListener("click", openMenu);

    // Close menu when clicking the X button
    closeMenuBtn.addEventListener("click", closeMenu);

    // Close menu when clicking outside on the dark overlay
    menuOverlay.addEventListener("click", closeMenu);

    // Close menu when pressing the Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && sideDrawer.classList.contains("open")) {
        closeMenu();
      }
    });

    // ---------------------------------------------------------
    // 7. DARK & LIGHT THEME TOGGLE (WITH LOCALSTORAGE)
    // ---------------------------------------------------------
    function applyTheme(theme) {
      if (theme === "light") {
        document.body.classList.add("light-mode");
        themeToggleText.textContent = "Switch to Dark Mode";
        themeToggleIcon.innerHTML = "&#9790;"; // Moon icon
      } else {
        document.body.classList.remove("light-mode");
        themeToggleText.textContent = "Switch to Light Mode";
        themeToggleIcon.innerHTML = "&#9728;"; // Sun icon
      }
    }

    function loadSavedTheme() {
      // Dark mode is the default if nothing is saved yet
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
      applyTheme(savedTheme);
    }

    themeToggleBtn.addEventListener("click", function () {
      const isCurrentlyLight = document.body.classList.contains("light-mode");
      const nextTheme = isCurrentlyLight ? "dark" : "light";
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
    });

    // ---------------------------------------------------------
    // 8. EVENT LISTENERS FOR NAVIGATION & SEARCH
    // ---------------------------------------------------------
    brandLogoLink.addEventListener("click", function (event) {
      event.preventDefault();
      showView("home");
    });

    navHomeBtn.addEventListener("click", function () {
      showView("home");
    });

    navWishlistBtn.addEventListener("click", function () {
      showView("wishlist");
    });

    backToHomeBtn.addEventListener("click", function () {
      showView("home");
    });

    exploreFromWishlistBtn.addEventListener("click", function () {
      showView("home");
    });

    // Live search as the user types
    searchInput.addEventListener("input", function () {
      renderGames(searchInput.value);
    });

    // Clear search button
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderGames("");
      searchInput.focus();
    });

    // Reset search button inside the empty search state
    resetSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderGames("");
      searchInput.focus();
    });

    // ---------------------------------------------------------
    // 9. INITIALIZE WEBSITE WHEN PAGE LOADS
    // ---------------------------------------------------------
    loadSavedTheme();
    updateWishlistBadge();
    renderGames("");
    renderWishlist();
  </script>
</body>
</html>
```

---

## Code Explanation (For Your Viva Preparation)

### 1. HTML Structure (Semantic Layout)
- `<header class="site-header">`: Top sticky bar holding the `images/logo.png` logo, `RATING HUB` title, and the three-dot button (`&#8943;` = `⋯`).
- `<div id="menuOverlay">` and `<aside id="sideDrawer">`: The backdrop overlay and slide-in right navigation drawer containing the close button (`×`), theme toggle button, and 6 navigation items. `Home` and `Wishlist` are `<button>` elements that switch views inside `index.html`, while the 4 teammates' pages are `<a href="...">` links.
- `<main>`: Holds two sections:
  - `#homeView`: Contains the `<section class="hero">` banner and `<section id="gamesSection">` with the search input, `#gamesGrid`, and `#emptySearchState`.
  - `#wishlistView`: Hidden by default using `.hidden`; displays `#wishlistGrid` or `#emptyWishlistState`.
- `<footer class="site-footer">`: Displays `RATING HUB`, `PLAY MORE. CHOOSE BETTER.`, and copyright text.

### 2. CSS Styling & Theme Management
- **CSS Variables (`:root` and `body.light-mode`)**: All theme colours (`--bg-primary`, `--bg-secondary`, `--accent-orange`, `--text-primary`, etc.) are declared once in `:root` for Dark Mode (`#071B3A`, `#102B52`, `#FF7900`, `#FFFFFF`). When JavaScript adds `.light-mode` to `<body>`, those variables automatically update the entire page—including both Home and Wishlist views.
- **Slide-In Drawer Animation**: `.side-drawer` sits off-screen using `transform: translateX(100%)`. Adding the `.open` class changes it to `transform: translateX(0)`, smoothly sliding it in from the right.
- **Responsive Grid (`.games-grid`)**: Uses CSS Grid with `repeat(4, 1fr)` on desktop, switching to `repeat(2, 1fr)` below `1024px` (tablets) and `1fr` below `600px` (mobile phones).

### 3. JavaScript Functions & Features
- **Game Data (`games` array)**: Stores the 4 games (`Minecraft`, `Grand Theft Auto V`, `Red Dead Redemption 2`, `God of War`) as objects with `id`, `name`, `genre`, `rating`, and `image`.
- **Card Creation (`createGameCard(game)`)**: Dynamically creates an `<article class="game-card">` element, checks `isGameInWishlist(game.id)` to choose a filled (`♥`) or outline (`♡`) heart, and attaches a click listener to `toggleWishlist(game.id)`.
- **Live Search (`renderGames(searchText)`)**: Converts both the input and each game's `name` to lowercase using `.toLowerCase()` and filters using `.includes()`. If no games match, it reveals `#emptySearchState`.
- **View Switching (`showView(viewName)`)**: Toggles the `.hidden` class between `#homeView` and `#wishlistView`, updates the active navigation highlight, re-renders the view, and closes the drawer.
- **Drawer Controls (`openMenu`, `closeMenu`)**: Triggered by `#openMenuBtn` (`⋯`), `#closeMenuBtn` (`×`), clicking `#menuOverlay` (outside the menu), or pressing `Escape` (`keydown` event).

### 4. `localStorage` Persistence
- **Wishlist (`ratinghub_wishlist`)**: `localStorage` only stores strings, so `saveWishlist()` uses `JSON.stringify(wishlistIds)` to convert the array of saved game IDs (like `["minecraft", "god-of-war"]`) into a string, and `getWishlist()` uses `JSON.parse(savedData)` to turn it back into a JavaScript array on page reload.
- **Theme (`ratinghub_theme`)**: Saves `"dark"` or `"light"` in `localStorage`. On page load, `loadSavedTheme()` reads it (defaulting to `"dark"`) and calls `applyTheme()` so your chosen theme survives page refreshes and stays consistent across Home and Wishlist.

### 5. Key Concepts to Highlight in Your Viva
1. **Why CSS Variables?** Instead of rewriting CSS rules for dark and light mode, changing one class (`light-mode`) on `<body>` updates every element automatically.
2. **Why `JSON.stringify` / `JSON.parse`?** `localStorage` can only store plain text strings, so arrays like the wishlist must be converted to JSON text when saving and parsed back to arrays when loading.
3. **Why DOM Manipulation (`createElement` + `renderGames`)?** Generating cards from the `games` array avoids repeating HTML 4 times and makes searching and updating heart icons automatic.
4. **Accessibility & UX Details:** `Escape` key closing, clicking outside overlay to close, `aria-expanded` / `aria-pressed` attributes, and clean empty states for both search and wishlist.

---

## How to Run & Verification Status
1. Place [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) inside your project folder alongside your `images/` folder (containing `logo.png` and your game images) and your teammates' HTML pages.
2. Double-click `index.html` to open it in Chrome, Edge, or Firefox (or use VS Code Live Server).

**What was verified here:**
- PowerShell structural checks passed on `index.html`: all 23 `document.getElementById(...)` calls match existing HTML IDs (`0` missing), `<style>` curly braces (`85/85`), `<script>` curly braces (`59/59`), parentheses (`158/158`), and square brackets (`3/3`) are balanced.
- **Not tested in a live browser here:** Headless Chrome and Microsoft Edge could not complete rendering inside this sandboxed environment, so please verify clicking the menu, searching, toggling dark/light mode, and refreshing after adding/removing wishlist items directly in your browser.

## User

tbn its good but give me gaming - cyberpunk vibe and also add the logo that i send you

## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity



## Antigravity

I updated [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) with a **gaming-cyberpunk** visual style and added your uploaded logo as a transparent PNG at [images/logo.png](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/images/logo.png).

### What Changed

1. **Added Your Uploaded Logo (`images/logo.png`)**
   - Converted the logo image you uploaded into a transparent-background PNG (removing the outer and inner checkerboard background around the character, stars, and swoosh) and saved it to [images/logo.png](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/images/logo.png).
   - Connected it cleanly in the header via `<img src="images/logo.png" alt="RATING HUB Logo" class="brand-logo" ... />` with a subtle orange neon drop-shadow.

2. **Gaming-Cyberpunk Visual Upgrade (Still Beginner-Friendly & Single-File)**
   - **Core Brand Palette Preserved:** Dark navy (`#071B3A`), secondary navy (`#102B52`), orange (`#FF7900`), and white (`#FFFFFF`), enhanced with subtle cyberpunk neon cyan (`--cyber-cyan: #00E5FF`) accents and glows.
   - **Cyber Grid Background:** Added a subtle `40px` cyber grid and dual neon corner glows (`cyan` + `orange`) on `body`.
   - **Hero HUD Styling:** Added a `// RATING HUB ONLINE` cyber badge, subtle scanline overlay (`::after`), glowing headline text-shadow, neon orange `Explore Games` button, and cyan-outlined `Top Rated` button.
   - **Cyberpunk Game Cards:** Added orange top accent bars, neon cyan/orange hover glows, cyber-cyan genre tags, glowing orange rating badges (`★ 4.8 / 5`), and neon-highlighted wishlist heart buttons.
   - **Dark/Light Mode & Persistence:** Dark mode remains the default, and toggling to Light Mode updates all CSS variables consistently across Home and Wishlist using `localStorage`.

### Checks Run
- Verified [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) with PowerShell: all `getElementById` calls match existing HTML IDs (`0` missing), and `<style>` braces (`88/88`) and `<script>` braces (`59/59`) are balanced.
- Visually inspected [images/logo.png](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/images/logo.png) to confirm the checkerboard background was removed cleanly without affecting the logo artwork.
- Live browser interaction (clicking the menu, searching, toggling dark/light mode, and wishlist persistence across page refreshes) should be checked by opening [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) directly in your browser.

## User

give me copypastable code , and our website theme is cyberpunk colours remember'

## Antigravity



## Antigravity



## Antigravity

Here is the complete copy-pasteable code for [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) updated with full **cyberpunk colours** (deep cyber night `#040B1A`, dark navy `#071B3A`, secondary navy `#102B52`, neon orange `#FF7900`, neon cyan `#00E5FF`, cyber purple `#A855F7`, and neon magenta `#FF2E93`) and connected to [images/logo.png](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/images/logo.png).

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RATING HUB — Play More. Choose Better.</title>

  <style>
    /* =========================================================
       1. CSS VARIABLES (CYBERPUNK COLOURS & THEME SYSTEM)
       Dark Mode is the default theme inside :root.
       Light Mode overrides these variables when body has .light-mode
       ========================================================= */
    :root {
      --bg-void: #040B1A;             /* Deep Cyberpunk Night Background */
      --bg-primary: #071B3A;          /* Main Dark Navy */
      --bg-secondary: #102B52;        /* Secondary Navy for cards & panels */
      --bg-header: rgba(4, 11, 26, 0.92);
      --bg-input: #061530;
      --accent-orange: #FF7900;       /* Neon Cyber Orange */
      --accent-orange-hover: #ff9433;
      --cyber-cyan: #00E5FF;          /* Neon Cyber Cyan */
      --cyber-purple: #A855F7;        /* Neon Cyber Purple */
      --cyber-pink: #FF2E93;          /* Neon Cyber Magenta */
      --text-primary: #FFFFFF;        /* Crisp White text */
      --text-secondary: #CBD5E1;
      --border-color: rgba(0, 229, 255, 0.32);
      --grid-line: rgba(0, 229, 255, 0.07);
      --card-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
      --neon-orange-glow: 0 0 18px rgba(255, 121, 0, 0.55);
      --neon-cyan-glow: 0 0 18px rgba(0, 229, 255, 0.38);
      --neon-pink-glow: 0 0 18px rgba(255, 46, 147, 0.35);
      --overlay-color: rgba(4, 11, 26, 0.78);
    }

    /* Light Mode colour variables */
    body.light-mode {
      --bg-void: #EEF3FA;
      --bg-primary: #F2F5FA;
      --bg-secondary: #FFFFFF;
      --bg-header: rgba(255, 255, 255, 0.95);
      --bg-input: #FFFFFF;
      --accent-orange: #FF7900;
      --accent-orange-hover: #e06800;
      --cyber-cyan: #0099CC;
      --cyber-purple: #7E22CE;
      --cyber-pink: #DB2777;
      --text-primary: #071B3A;        /* Dark Navy text in light mode */
      --text-secondary: #334E73;
      --border-color: rgba(7, 27, 58, 0.18);
      --grid-line: rgba(0, 153, 204, 0.06);
      --card-shadow: 0 8px 22px rgba(7, 27, 58, 0.12);
      --neon-orange-glow: 0 4px 14px rgba(255, 121, 0, 0.28);
      --neon-cyan-glow: 0 4px 14px rgba(0, 153, 204, 0.22);
      --neon-pink-glow: 0 4px 14px rgba(219, 39, 119, 0.2);
      --overlay-color: rgba(7, 27, 58, 0.52);
    }

    /* =========================================================
       2. GLOBAL RESET & CYBERPUNK GRID BACKGROUND
       ========================================================= */
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      background-color: var(--bg-void);
      /* Multi-layer cyberpunk neon glow + cyber grid */
      background-image:
        radial-gradient(circle at 10% 12%, rgba(0, 229, 255, 0.18), transparent 38%),
        radial-gradient(circle at 90% 15%, rgba(255, 121, 0, 0.18), transparent 38%),
        radial-gradient(circle at 50% 85%, rgba(168, 85, 247, 0.14), transparent 42%),
        linear-gradient(var(--grid-line) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 100% 100%, 38px 38px, 38px 38px;
      color: var(--text-primary);
      line-height: 1.6;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      transition: background-color 0.25s ease, color 0.25s ease;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button {
      font-family: inherit;
      cursor: pointer;
    }

    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Helper class used by JavaScript to hide/show sections */
    .hidden {
      display: none !important;
    }

    /* =========================================================
       3. HEADER & NAVIGATION BAR
       ========================================================= */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--bg-header);
      border-bottom: 2px solid var(--cyber-cyan);
      box-shadow: 0 4px 24px rgba(0, 229, 255, 0.16);
      backdrop-filter: blur(12px);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 78px;
      gap: 12px;
    }

    /* Logo + Brand Name */
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 900;
      font-size: 1.3rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .brand-logo {
      height: 52px;
      width: auto;
      object-fit: contain;
      display: block;
      filter: drop-shadow(0 0 12px rgba(255, 121, 0, 0.45));
    }

    .brand-name span {
      color: var(--accent-orange);
      text-shadow: 0 0 12px rgba(255, 121, 0, 0.55);
    }

    /* Three-dot menu icon button (⋯) with cyberpunk neon border */
    .menu-trigger {
      background-color: var(--bg-secondary);
      color: var(--cyber-cyan);
      border: 1px solid var(--cyber-cyan);
      border-radius: 8px;
      width: 46px;
      height: 46px;
      font-size: 1.5rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: var(--neon-cyan-glow);
      transition: all 0.2s ease;
    }

    .menu-trigger:hover,
    .menu-trigger:focus-visible {
      border-color: var(--accent-orange);
      color: var(--accent-orange);
      box-shadow: var(--neon-orange-glow);
      transform: translateY(-1px);
      outline: none;
    }

    /* =========================================================
       4. SLIDE-IN SIDE NAVIGATION PANEL (FROM THE RIGHT)
       ========================================================= */
    .menu-overlay {
      position: fixed;
      inset: 0;
      background-color: var(--overlay-color);
      backdrop-filter: blur(4px);
      z-index: 190;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.25s ease, visibility 0.25s ease;
    }

    .menu-overlay.open {
      opacity: 1;
      visibility: visible;
    }

    .side-drawer {
      position: fixed;
      top: 0;
      right: 0;
      height: 100vh;
      width: 315px;
      max-width: 85vw;
      background-color: var(--bg-secondary);
      background-image: linear-gradient(
        180deg,
        rgba(0, 229, 255, 0.1),
        rgba(168, 85, 247, 0.07) 45%,
        transparent 80%
      );
      color: var(--text-primary);
      border-left: 3px solid var(--cyber-cyan);
      box-shadow: -10px 0 34px rgba(0, 0, 0, 0.65);
      z-index: 200;
      padding: 24px 20px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      transform: translateX(100%); /* Hidden off-screen to the right */
      transition: transform 0.3s ease;
      overflow-y: auto;
    }

    .side-drawer.open {
      transform: translateX(0);    /* Slides in when .open is added */
    }

    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border-color);
    }

    .drawer-title {
      font-size: 1rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--cyber-cyan);
      text-shadow: 0 0 10px rgba(0, 229, 255, 0.4);
    }

    .close-btn {
      background: transparent;
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      width: 36px;
      height: 36px;
      border-radius: 8px;
      font-size: 1.4rem;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .close-btn:hover {
      background-color: var(--cyber-pink);
      border-color: var(--cyber-pink);
      color: #FFFFFF;
      box-shadow: var(--neon-pink-glow);
    }

    /* Dark / Light Theme Toggle inside the side drawer */
    .theme-toggle-btn {
      width: 100%;
      padding: 12px 14px;
      border-radius: 8px;
      border: 1px solid var(--accent-orange);
      background-color: var(--bg-primary);
      color: var(--text-primary);
      font-weight: 700;
      font-size: 0.94rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: var(--neon-orange-glow);
      transition: background-color 0.2s ease, color 0.2s ease;
    }

    .theme-toggle-btn:hover {
      background-color: var(--accent-orange);
      color: #FFFFFF;
    }

    /* Navigation Links List */
    .nav-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .nav-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 12px 14px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.98rem;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-primary);
      text-align: left;
      transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
    }

    .nav-link:hover {
      background-color: rgba(0, 229, 255, 0.12);
      border-color: var(--cyber-cyan);
      transform: translateX(-3px);
    }

    .nav-link.active {
      background: linear-gradient(90deg, var(--accent-orange), var(--cyber-pink));
      border-color: var(--accent-orange);
      color: #FFFFFF;
      box-shadow: var(--neon-orange-glow);
    }

    .wishlist-badge {
      background-color: rgba(0, 229, 255, 0.22);
      border: 1px solid rgba(0, 229, 255, 0.45);
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 700;
    }

    /* =========================================================
       5. CYBERPUNK GAMING HERO SECTION
       Always keeps dark overlay + neon white text for contrast
       ========================================================= */
    main {
      flex: 1;
    }

    .hero {
      position: relative;
      padding: 98px 20px;
      text-align: center;
      color: #FFFFFF;
      background-color: #040B1A;
      /* Dark cyber overlay + gaming background image + neon gradient fallback */
      background-image:
        linear-gradient(135deg, rgba(4, 11, 26, 0.88), rgba(16, 43, 82, 0.78)),
        url("images/hero-bg.jpg"),
        radial-gradient(circle at 20% 25%, rgba(0, 229, 255, 0.32), transparent 45%),
        radial-gradient(circle at 80% 30%, rgba(255, 46, 147, 0.28), transparent 45%),
        radial-gradient(circle at 50% 80%, rgba(255, 121, 0, 0.28), transparent 50%),
        linear-gradient(180deg, #071B3A 0%, #102B52 100%);
      background-size: cover;
      background-position: center;
      border-bottom: 2px solid var(--cyber-cyan);
      box-shadow: 0 8px 30px rgba(0, 229, 255, 0.16);
      overflow: hidden;
    }

    /* Subtle cyberpunk scanlines over the hero */
    .hero::after {
      content: "";
      position: absolute;
      inset: 0;
      background-image: repeating-linear-gradient(
        to bottom,
        rgba(0, 229, 255, 0.03) 0px,
        rgba(0, 229, 255, 0.03) 1px,
        transparent 1px,
        transparent 4px
      );
      pointer-events: none;
    }

    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 780px;
      margin: 0 auto;
    }

    .hero-tag {
      display: inline-block;
      background-color: rgba(0, 229, 255, 0.12);
      border: 1px solid #00E5FF;
      color: #00E5FF;
      font-weight: 800;
      font-size: 0.82rem;
      letter-spacing: 0.16em;
      padding: 6px 16px;
      border-radius: 4px;
      margin-bottom: 20px;
      box-shadow: 0 0 16px rgba(0, 229, 255, 0.35);
    }

    .hero h1 {
      font-size: clamp(2.1rem, 5vw, 3.5rem);
      font-weight: 900;
      letter-spacing: 0.05em;
      line-height: 1.15;
      margin-bottom: 18px;
      color: #FFFFFF;
      text-shadow:
        0 0 18px rgba(0, 229, 255, 0.45),
        0 0 28px rgba(255, 121, 0, 0.45);
    }

    .hero p {
      font-size: 1.08rem;
      color: #E2E8F0;
      margin-bottom: 32px;
      max-width: 650px;
      margin-left: auto;
      margin-right: auto;
    }

    .hero-buttons {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 16px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 13px 28px;
      border-radius: 6px;
      font-weight: 800;
      font-size: 0.95rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      border: 2px solid transparent;
      transition: all 0.2s ease;
    }

    .btn:hover {
      transform: translateY(-2px);
    }

    .btn-primary {
      background: linear-gradient(90deg, #FF7900, #FF2E93);
      color: #FFFFFF;
      box-shadow: var(--neon-orange-glow);
    }

    .btn-primary:hover {
      background: linear-gradient(90deg, #ff9433, #ff4fa3);
      box-shadow: 0 0 26px rgba(255, 121, 0, 0.75);
    }

    .btn-outline {
      background-color: rgba(7, 27, 58, 0.65);
      border-color: #00E5FF;
      color: #00E5FF;
      box-shadow: 0 0 16px rgba(0, 229, 255, 0.28);
    }

    .btn-outline:hover {
      background-color: rgba(0, 229, 255, 0.18);
      color: #FFFFFF;
      border-color: var(--accent-orange);
    }

    /* =========================================================
       6. SEARCH BAR & GAMES SECTION
       ========================================================= */
    .section {
      padding: 58px 0;
    }

    .section-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 26px;
    }

    .section-title {
      font-size: 1.9rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    .section-title span {
      color: var(--accent-orange);
      text-shadow: 0 0 12px rgba(255, 121, 0, 0.4);
    }

    .section-subtitle {
      color: var(--text-secondary);
      font-size: 0.96rem;
      margin-top: 4px;
    }

    /* Search Bar */
    .search-wrapper {
      display: flex;
      gap: 10px;
      margin-bottom: 34px;
      max-width: 560px;
    }

    .search-input {
      flex: 1;
      padding: 13px 16px;
      border-radius: 8px;
      border: 2px solid var(--border-color);
      background-color: var(--bg-input);
      color: var(--text-primary);
      font-size: 1rem;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .search-input::placeholder {
      color: var(--text-secondary);
      opacity: 0.8;
    }

    .search-input:focus {
      outline: none;
      border-color: var(--cyber-cyan);
      box-shadow: var(--neon-cyan-glow);
    }

    .clear-search-btn {
      padding: 0 20px;
      border-radius: 8px;
      border: 1px solid var(--border-color);
      background-color: var(--bg-secondary);
      color: var(--cyber-cyan);
      font-weight: 700;
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 0.06em;
    }

    .clear-search-btn:hover {
      border-color: var(--accent-orange);
      color: var(--accent-orange);
      box-shadow: var(--neon-orange-glow);
    }

    /* =========================================================
       7. GAME CARDS GRID (4 CYBERPUNK CARDS)
       ========================================================= */
    .games-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 22px;
    }

    .game-card {
      position: relative;
      background-color: var(--bg-secondary);
      background-image: linear-gradient(180deg, rgba(0, 229, 255, 0.05), transparent 60%);
      border: 1px solid var(--border-color);
      border-top: 3px solid var(--accent-orange);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: var(--card-shadow);
      display: flex;
      flex-direction: column;
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }

    .game-card:hover {
      transform: translateY(-6px);
      border-color: var(--cyber-cyan);
      box-shadow: var(--neon-cyan-glow), var(--neon-orange-glow);
    }

    /* Image container with cyberpunk neon gradient fallback */
    .card-image-box {
      position: relative;
      height: 205px;
      background: linear-gradient(135deg, #071B3A 0%, #102B52 45%, #7E22CE 80%, #FF7900 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-bottom: 1px solid var(--border-color);
    }

    .card-image-fallback {
      color: #FFFFFF;
      font-weight: 900;
      font-size: 1.05rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      text-align: center;
      padding: 16px;
      text-shadow: 0 0 14px rgba(0, 229, 255, 0.8);
    }

    .card-image {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .card-body {
      padding: 18px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .game-genre {
      display: inline-block;
      align-self: flex-start;
      font-size: 0.74rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--cyber-cyan);
      background-color: rgba(0, 229, 255, 0.12);
      border: 1px solid rgba(0, 229, 255, 0.4);
      padding: 3px 10px;
      border-radius: 4px;
      margin-bottom: 10px;
    }

    .game-title {
      font-size: 1.15rem;
      font-weight: 800;
      margin-bottom: 16px;
      color: var(--text-primary);
    }

    .card-footer {
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Rating display in Neon Orange */
    .game-rating {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 800;
      font-size: 0.98rem;
      color: var(--accent-orange);
      background-color: rgba(255, 121, 0, 0.14);
      border: 1px solid rgba(255, 121, 0, 0.45);
      padding: 5px 11px;
      border-radius: 6px;
    }

    /* Heart Wishlist Button */
    .wishlist-btn {
      width: 42px;
      height: 42px;
      border-radius: 8px;
      border: 2px solid var(--border-color);
      background-color: var(--bg-primary);
      color: var(--cyber-cyan);
      font-size: 1.25rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .wishlist-btn:hover {
      border-color: var(--cyber-pink);
      color: var(--cyber-pink);
      box-shadow: var(--neon-pink-glow);
      transform: scale(1.06);
    }

    /* Visual state when the game IS saved in Wishlist */
    .wishlist-btn.saved {
      background: linear-gradient(135deg, #FF7900, #FF2E93);
      border-color: #FF7900;
      color: #FFFFFF;
      box-shadow: var(--neon-orange-glow);
    }

    /* =========================================================
       8. EMPTY STATES (SEARCH & WISHLIST)
       ========================================================= */
    .empty-state {
      background-color: var(--bg-secondary);
      border: 2px dashed var(--cyber-cyan);
      border-radius: 14px;
      padding: 50px 24px;
      text-align: center;
      max-width: 560px;
      margin: 24px auto 0;
      box-shadow: var(--neon-cyan-glow);
    }

    .empty-icon {
      font-size: 2.8rem;
      color: var(--accent-orange);
      margin-bottom: 12px;
    }

    .empty-state h3 {
      font-size: 1.35rem;
      margin-bottom: 8px;
    }

    .empty-state p {
      color: var(--text-secondary);
      margin-bottom: 22px;
    }

    /* =========================================================
       9. FOOTER
       ========================================================= */
    .site-footer {
      background-color: var(--bg-secondary);
      border-top: 2px solid var(--cyber-cyan);
      box-shadow: 0 -4px 20px rgba(0, 229, 255, 0.12);
      padding: 30px 20px;
      text-align: center;
    }

    .footer-brand {
      font-size: 1.25rem;
      font-weight: 900;
      letter-spacing: 0.08em;
    }

    .footer-brand span {
      color: var(--accent-orange);
    }

    .footer-tagline {
      color: var(--cyber-cyan);
      font-weight: 800;
      font-size: 0.88rem;
      letter-spacing: 0.14em;
      margin: 6px 0;
    }

    .footer-copy {
      color: var(--text-secondary);
      font-size: 0.85rem;
    }

    /* =========================================================
       10. RESPONSIVE MEDIA QUERIES (TABLET & MOBILE)
       ========================================================= */
    @media (max-width: 1024px) {
      .games-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .games-grid {
        grid-template-columns: 1fr;
      }

      .brand-logo {
        height: 42px;
      }

      .brand-name {
        font-size: 1.05rem;
      }

      .hero {
        padding: 68px 16px;
      }

      .search-wrapper {
        flex-direction: column;
      }

      .clear-search-btn {
        padding: 11px;
      }
    }
  </style>
</head>
<body>
  <!-- =========================================================
       HEADER SECTION (Logo + Three-Dot Menu Button)
       ========================================================= -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="#home" class="brand" id="brandLogoLink" aria-label="RATING HUB Home">
        <img
          src="images/logo.png"
          alt="RATING HUB Logo"
          class="brand-logo"
          onerror="this.style.display='none'"
        />
        <span class="brand-name">RATING <span>HUB</span></span>
      </a>

      <button
        type="button"
        class="menu-trigger"
        id="openMenuBtn"
        aria-label="Open navigation menu"
        aria-expanded="false"
        aria-controls="sideDrawer"
      >
        &#8943;
      </button>
    </div>
  </header>

  <!-- =========================================================
       SLIDE-IN SIDE NAVIGATION PANEL
       ========================================================= -->
  <div class="menu-overlay" id="menuOverlay"></div>

  <aside class="side-drawer" id="sideDrawer" aria-hidden="true">
    <div class="drawer-header">
      <span class="drawer-title">// NAV MENU</span>
      <button
        type="button"
        class="close-btn"
        id="closeMenuBtn"
        aria-label="Close navigation menu"
      >
        &times;
      </button>
    </div>

    <!-- Dark / Light Mode Toggle Button -->
    <button type="button" class="theme-toggle-btn" id="themeToggleBtn">
      <span id="themeToggleText">Switch to Light Mode</span>
      <span id="themeToggleIcon">&#9728;</span>
    </button>

    <!-- Navigation Links (Teammates' pages are kept as links) -->
    <nav aria-label="Main Navigation">
      <ul class="nav-list">
        <li>
          <button type="button" class="nav-link active" id="navHomeBtn">
            <span>Home</span>
          </button>
        </li>
        <li>
          <!-- Update href if your group member used a different file name -->
          <a href="top-rated.html" class="nav-link">
            <span>Top Rated Games</span>
          </a>
        </li>
        <li>
          <a href="compare.html" class="nav-link">
            <span>Compare Ratings</span>
          </a>
        </li>
        <li>
          <button type="button" class="nav-link" id="navWishlistBtn">
            <span>Wishlist</span>
            <span class="wishlist-badge" id="wishlistCountBadge">0</span>
          </button>
        </li>
        <li>
          <a href="search.html" class="nav-link">
            <span>Search More</span>
          </a>
        </li>
        <li>
          <a href="profile.html" class="nav-link">
            <span>Account &amp; Profile</span>
          </a>
        </li>
      </ul>
    </nav>
  </aside>

  <!-- =========================================================
       MAIN CONTENT AREA (CONTAINS HOME VIEW & WISHLIST VIEW)
       ========================================================= -->
  <main>
    <!-- ==================== HOME VIEW ==================== -->
    <div id="homeView">
      <!-- Hero Section -->
      <section class="hero" id="home">
        <div class="hero-content">
          <span class="hero-tag">// RATING HUB ONLINE</span>
          <h1>PLAY MORE. CHOOSE BETTER.</h1>
          <p>
            Explore top PC and console titles, check trusted ratings out of 5,
            filter games in real time, and lock in your next favourite in your wishlist.
          </p>
          <div class="hero-buttons">
            <a href="#gamesSection" class="btn btn-primary">Explore Games</a>
            <a href="top-rated.html" class="btn btn-outline">Top Rated</a>
          </div>
        </div>
      </section>

      <!-- Search & Featured Games Section -->
      <section class="section" id="gamesSection">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Featured <span>Games</span></h2>
              <p class="section-subtitle">
                Search by title or tap the heart icon to save games to your wishlist.
              </p>
            </div>
          </div>

          <!-- Search Bar -->
          <div class="search-wrapper">
            <input
              type="search"
              id="searchInput"
              class="search-input"
              placeholder="Search games by name (e.g. Minecraft, God of War)..."
              aria-label="Search games by name"
            />
            <button type="button" id="clearSearchBtn" class="clear-search-btn">
              Clear
            </button>
          </div>

          <!-- 4 Game Cards Container (Rendered by JavaScript) -->
          <div class="games-grid" id="gamesGrid"></div>

          <!-- Empty Search Results State -->
          <div class="empty-state hidden" id="emptySearchState">
            <div class="empty-icon">&#128269;</div>
            <h3>No Games Found</h3>
            <p>
              We could not find any game matching your search. Try another title or reset the search bar.
            </p>
            <button type="button" class="btn btn-primary" id="resetSearchBtn">
              Show All Games
            </button>
          </div>
        </div>
      </section>
    </div>

    <!-- ==================== WISHLIST VIEW ==================== -->
    <section class="section hidden" id="wishlistView">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">My <span>Wishlist</span></h2>
            <p class="section-subtitle" id="wishlistSubtitle">
              Your saved games are stored automatically in your browser.
            </p>
          </div>
          <button type="button" class="btn btn-primary" id="backToHomeBtn">
            Back to Home
          </button>
        </div>

        <!-- Saved Games Container (Rendered by JavaScript) -->
        <div class="games-grid" id="wishlistGrid"></div>

        <!-- Empty Wishlist State -->
        <div class="empty-state hidden" id="emptyWishlistState">
          <div class="empty-icon">&#9825;</div>
          <h3>Your Wishlist is Empty</h3>
          <p>
            You have not saved any games yet. Browse the featured games and click the
            heart button to add your favourites here.
          </p>
          <button type="button" class="btn btn-primary" id="exploreFromWishlistBtn">
            Explore Games
          </button>
        </div>
      </div>
    </section>
  </main>

  <!-- =========================================================
       FOOTER SECTION
       ========================================================= -->
  <footer class="site-footer">
    <div class="container">
      <p class="footer-brand">RATING <span>HUB</span></p>
      <p class="footer-tagline">PLAY MORE. CHOOSE BETTER.</p>
      <p class="footer-copy">&copy; 2026 RATING HUB. All rights reserved.</p>
    </div>
  </footer>

  <!-- =========================================================
       VANILLA JAVASCRIPT (DATA, NAVIGATION, SEARCH, WISHLIST, THEME)
       ========================================================= -->
  <script>
    // ---------------------------------------------------------
    // 1. GAME DATA ARRAY
    // Update the "image" path if your images folder uses different filenames.
    // ---------------------------------------------------------
    const games = [
      {
        id: "minecraft",
        name: "Minecraft",
        genre: "Sandbox / Survival",
        rating: 4.8,
        image: "images/minecraft.jpg"
      },
      {
        id: "gta-v",
        name: "Grand Theft Auto V",
        genre: "Action-Adventure",
        rating: 4.7,
        image: "images/gta5.jpg"
      },
      {
        id: "rdr-2",
        name: "Red Dead Redemption 2",
        genre: "Action-Adventure",
        rating: 4.9,
        image: "images/rdr2.jpg"
      },
      {
        id: "god-of-war",
        name: "God of War",
        genre: "Action RPG",
        rating: 4.9,
        image: "images/god-of-war.jpg"
      }
    ];

    // Keys used to save data in browser localStorage
    const WISHLIST_STORAGE_KEY = "ratinghub_wishlist";
    const THEME_STORAGE_KEY = "ratinghub_theme";

    // ---------------------------------------------------------
    // 2. SELECTING IMPORTANT HTML ELEMENTS
    // ---------------------------------------------------------
    const openMenuBtn = document.getElementById("openMenuBtn");
    const closeMenuBtn = document.getElementById("closeMenuBtn");
    const sideDrawer = document.getElementById("sideDrawer");
    const menuOverlay = document.getElementById("menuOverlay");

    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeToggleText = document.getElementById("themeToggleText");
    const themeToggleIcon = document.getElementById("themeToggleIcon");

    const brandLogoLink = document.getElementById("brandLogoLink");
    const navHomeBtn = document.getElementById("navHomeBtn");
    const navWishlistBtn = document.getElementById("navWishlistBtn");
    const wishlistCountBadge = document.getElementById("wishlistCountBadge");

    const homeView = document.getElementById("homeView");
    const wishlistView = document.getElementById("wishlistView");
    const backToHomeBtn = document.getElementById("backToHomeBtn");
    const exploreFromWishlistBtn = document.getElementById("exploreFromWishlistBtn");

    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const resetSearchBtn = document.getElementById("resetSearchBtn");

    const gamesGrid = document.getElementById("gamesGrid");
    const emptySearchState = document.getElementById("emptySearchState");
    const wishlistGrid = document.getElementById("wishlistGrid");
    const emptyWishlistState = document.getElementById("emptyWishlistState");
    const wishlistSubtitle = document.getElementById("wishlistSubtitle");

    // ---------------------------------------------------------
    // 3. WISHLIST LOCALSTORAGE FUNCTIONS
    // ---------------------------------------------------------
    // Reads the saved game IDs array from localStorage
    function getWishlist() {
      const savedData = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!savedData) {
        return [];
      }
      try {
        return JSON.parse(savedData);
      } catch (error) {
        return [];
      }
    }

    // Saves the updated array of game IDs into localStorage
    function saveWishlist(wishlistIds) {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    }

    // Checks whether a specific game is currently in the wishlist
    function isGameInWishlist(gameId) {
      const wishlist = getWishlist();
      return wishlist.includes(gameId);
    }

    // Adds a game if not saved, or removes it if already saved
    function toggleWishlist(gameId) {
      let wishlist = getWishlist();

      if (wishlist.includes(gameId)) {
        wishlist = wishlist.filter(function (id) {
          return id !== gameId;
        });
      } else {
        wishlist.push(gameId);
      }

      saveWishlist(wishlist);
      updateWishlistBadge();

      // Re-render both views so heart icons and wishlist cards stay in sync
      renderGames(searchInput.value);
      renderWishlist();
    }

    // Updates the number shown next to "Wishlist" in the side menu
    function updateWishlistBadge() {
      const count = getWishlist().length;
      wishlistCountBadge.textContent = count;
    }

    // ---------------------------------------------------------
    // 4. BUILDING & RENDERING GAME CARDS
    // ---------------------------------------------------------
    // Creates the HTML card element for a single game object
    function createGameCard(game) {
      const saved = isGameInWishlist(game.id);
      const heartSymbol = saved ? "&#9829;" : "&#9825;"; // Filled heart ♥ vs outline ♡
      const savedClass = saved ? "saved" : "";
      const buttonLabel = saved ? "Remove from wishlist" : "Add to wishlist";

      const card = document.createElement("article");
      card.className = "game-card";

      card.innerHTML = `
        <div class="card-image-box">
          <span class="card-image-fallback">${game.name}</span>
          <img
            src="${game.image}"
            alt="${game.name} cover"
            class="card-image"
            onerror="this.style.display='none'"
          />
        </div>
        <div class="card-body">
          <span class="game-genre">${game.genre}</span>
          <h3 class="game-title">${game.name}</h3>
          <div class="card-footer">
            <span class="game-rating">&#9733; ${game.rating.toFixed(1)} / 5</span>
            <button
              type="button"
              class="wishlist-btn ${savedClass}"
              aria-label="${buttonLabel}"
              aria-pressed="${saved}"
              title="${buttonLabel}"
            >
              ${heartSymbol}
            </button>
          </div>
        </div>
      `;

      // Attach click event to the heart button inside this card
      const heartBtn = card.querySelector(".wishlist-btn");
      heartBtn.addEventListener("click", function () {
        toggleWishlist(game.id);
      });

      return card;
    }

    // Renders filtered games on the Home page
    function renderGames(searchText) {
      const query = (searchText || "").trim().toLowerCase();
      gamesGrid.innerHTML = "";

      const matchingGames = games.filter(function (game) {
        return game.name.toLowerCase().includes(query);
      });

      if (matchingGames.length === 0) {
        emptySearchState.classList.remove("hidden");
      } else {
        emptySearchState.classList.add("hidden");
        matchingGames.forEach(function (game) {
          gamesGrid.appendChild(createGameCard(game));
        });
      }
    }

    // Renders saved games inside the Wishlist view
    function renderWishlist() {
      const wishlistIds = getWishlist();
      wishlistGrid.innerHTML = "";

      const savedGames = games.filter(function (game) {
        return wishlistIds.includes(game.id);
      });

      if (savedGames.length === 0) {
        emptyWishlistState.classList.remove("hidden");
        wishlistSubtitle.textContent = "0 games saved in your wishlist.";
      } else {
        emptyWishlistState.classList.add("hidden");
        const word = savedGames.length === 1 ? "game" : "games";
        wishlistSubtitle.textContent = savedGames.length + " " + word + " saved in your wishlist.";

        savedGames.forEach(function (game) {
          wishlistGrid.appendChild(createGameCard(game));
        });
      }
    }

    // ---------------------------------------------------------
    // 5. SWITCHING BETWEEN HOME AND WISHLIST VIEWS
    // ---------------------------------------------------------
    function showView(viewName) {
      if (viewName === "wishlist") {
        homeView.classList.add("hidden");
        wishlistView.classList.remove("hidden");
        navHomeBtn.classList.remove("active");
        navWishlistBtn.classList.add("active");
        renderWishlist();
      } else {
        wishlistView.classList.add("hidden");
        homeView.classList.remove("hidden");
        navWishlistBtn.classList.remove("active");
        navHomeBtn.classList.add("active");
        renderGames(searchInput.value);
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
      closeMenu();
    }

    // ---------------------------------------------------------
    // 6. SIDE NAVIGATION MENU CONTROLS
    // ---------------------------------------------------------
    function openMenu() {
      sideDrawer.classList.add("open");
      menuOverlay.classList.add("open");
      sideDrawer.setAttribute("aria-hidden", "false");
      openMenuBtn.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      sideDrawer.classList.remove("open");
      menuOverlay.classList.remove("open");
      sideDrawer.setAttribute("aria-hidden", "true");
      openMenuBtn.setAttribute("aria-expanded", "false");
    }

    // Open menu when clicking the three-dot button
    openMenuBtn.addEventListener("click", openMenu);

    // Close menu when clicking the X button
    closeMenuBtn.addEventListener("click", closeMenu);

    // Close menu when clicking outside on the dark overlay
    menuOverlay.addEventListener("click", closeMenu);

    // Close menu when pressing the Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && sideDrawer.classList.contains("open")) {
        closeMenu();
      }
    });

    // ---------------------------------------------------------
    // 7. DARK & LIGHT THEME TOGGLE (WITH LOCALSTORAGE)
    // ---------------------------------------------------------
    function applyTheme(theme) {
      if (theme === "light") {
        document.body.classList.add("light-mode");
        themeToggleText.textContent = "Switch to Dark Mode";
        themeToggleIcon.innerHTML = "&#9790;"; // Moon icon
      } else {
        document.body.classList.remove("light-mode");
        themeToggleText.textContent = "Switch to Light Mode";
        themeToggleIcon.innerHTML = "&#9728;"; // Sun icon
      }
    }

    function loadSavedTheme() {
      // Dark mode is the default if nothing is saved yet
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
      applyTheme(savedTheme);
    }

    themeToggleBtn.addEventListener("click", function () {
      const isCurrentlyLight = document.body.classList.contains("light-mode");
      const nextTheme = isCurrentlyLight ? "dark" : "light";
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
    });

    // ---------------------------------------------------------
    // 8. EVENT LISTENERS FOR NAVIGATION & SEARCH
    // ---------------------------------------------------------
    brandLogoLink.addEventListener("click", function (event) {
      event.preventDefault();
      showView("home");
    });

    navHomeBtn.addEventListener("click", function () {
      showView("home");
    });

    navWishlistBtn.addEventListener("click", function () {
      showView("wishlist");
    });

    backToHomeBtn.addEventListener("click", function () {
      showView("home");
    });

    exploreFromWishlistBtn.addEventListener("click", function () {
      showView("home");
    });

    // Live search as the user types
    searchInput.addEventListener("input", function () {
      renderGames(searchInput.value);
    });

    // Clear search button
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderGames("");
      searchInput.focus();
    });

    // Reset search button inside the empty search state
    resetSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderGames("");
      searchInput.focus();
    });

    // ---------------------------------------------------------
    // 9. INITIALIZE WEBSITE WHEN PAGE LOADS
    // ---------------------------------------------------------
    loadSavedTheme();
    updateWishlistBadge();
    renderGames("");
    renderWishlist();
  </script>
</body>
</html>
```

*(Verified after the final edit: `0` missing HTML IDs for `getElementById`, balanced CSS braces `88/88`, JS braces `59/59`, and JS parentheses `158/158`. Open [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) in your browser to test the interactive features live.)*

## User

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="RATING HUB - Play More. Choose Better.">
  <title>RATING HUB | Gaming Arena</title>

  <style>
    /* =========================
       1. THEME SETTINGS
    ========================= */

    :root {
      --bg: #101216;
      --surface: #191D24;
      --surface2: #222833;
      --text: #F4F5F7;
      --muted: #A7AFBA;
      --accent: #FF6B1A;
      --accent-hover: #E9570A;
      --border: #303743;
      --header: #0B0D11;
      --shadow: 0 10px 25px rgba(0,0,0,0.2);
    }

    body.light-mode {
      --bg: #F1F3F6;
      --surface: #FFFFFF;
      --surface2: #E8ECF1;
      --text: #171B22;
      --muted: #626D7B;
      --accent: #E95B12;
      --accent-hover: #CC4A08;
      --border: #D8DEE6;
      --header: #FFFFFF;
      --shadow: 0 10px 25px rgba(25,35,50,0.08);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: Arial, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      transition: background 0.2s, color 0.2s;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    button, input {
      font: inherit;
    }

    button {
      cursor: pointer;
    }

    .container {
      width: 90%;
      max-width: 1180px;
      margin: auto;
    }

    /* =========================
       2. HEADER
    ========================= */

    .site-header {
      background: var(--header);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-inner {
      min-height: 78px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .brand-logo {
      width: min(250px, 48vw);
      height: 58px;
      object-fit: contain;
      object-position: left center;
    }

    .menu-trigger {
      width: 48px;
      height: 44px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 7px;
      color: var(--text);
      font-size: 30px;
      line-height: 1;
      transition: 0.2s;
    }

    .menu-trigger:hover {
      background: var(--accent);
      color: white;
    }

    /* =========================
       3. SIDE MENU
    ========================= */

    .menu-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      z-index: 200;
    }

    .menu-overlay.open {
      display: block;
    }

    .side-drawer {
      position: fixed;
      top: 0;
      right: -340px;
      width: min(320px, 86vw);
      height: 100vh;
      padding: 25px;
      background: var(--surface);
      border-left: 1px solid var(--border);
      z-index: 300;
      transition: right 0.3s ease;
      overflow-y: auto;
    }

    .side-drawer.open {
      right: 0;
    }

    .drawer-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
    }

    .drawer-title {
      color: var(--accent);
      font-size: 18px;
      font-weight: 900;
    }

    .close-btn {
      border: none;
      background: transparent;
      color: var(--text);
      font-size: 30px;
    }

    .theme-toggle-btn {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 12px;
      margin-bottom: 20px;
      border: none;
      border-radius: 6px;
      background: var(--accent);
      color: white;
      font-weight: bold;
    }

    .nav-list {
      list-style: none;
    }

    .nav-list li {
      margin-bottom: 8px;
    }

    .nav-link {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 12px;
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--border);
      color: var(--text);
      text-align: left;
      font-weight: bold;
      border-radius: 5px;
    }

    .nav-link:hover,
    .nav-link.active {
      background: var(--surface2);
      color: var(--accent);
    }

    .wishlist-badge {
      background: var(--accent);
      color: white;
      padding: 1px 8px;
      border-radius: 20px;
      font-size: 12px;
    }

    /* =========================
       4. HERO SECTION
    ========================= */

    .hero {
      min-height: 500px;
      padding: 80px 8%;
      display: flex;
      align-items: center;
      background:
        linear-gradient(
          90deg,
          rgba(9,12,17,0.96),
          rgba(9,12,17,0.78),
          rgba(9,12,17,0.25)
        ),
        url("https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1800")
        center/cover;
    }

    .hero-content {
      max-width: 680px;
    }

    .hero-tag {
      color: #FF9A5F;
      font-size: 12px;
      font-weight: bold;
      letter-spacing: 3px;
    }

    .hero h1 {
      color: white;
      font-size: clamp(38px, 6vw, 68px);
      line-height: 1.08;
      font-weight: 900;
      margin: 20px 0;
      text-transform: uppercase;
    }

    .hero h1 span {
      color: #FF792F;
    }

    .hero p {
      max-width: 540px;
      color: #E0E4E9;
      font-size: 19px;
      line-height: 1.7;
    }

    .hero-buttons {
      display: flex;
      gap: 13px;
      flex-wrap: wrap;
      margin-top: 28px;
    }

    /* =========================
       5. BUTTONS
    ========================= */

    .btn {
      display: inline-block;
      padding: 13px 21px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
      transition: 0.2s;
    }

    .btn:hover {
      transform: translateY(-2px);
    }

    .btn-primary {
      background: var(--accent);
      border: 1px solid var(--accent);
      color: white;
    }

    .btn-primary:hover {
      background: var(--accent-hover);
    }

    .btn-outline {
      background: rgba(255,255,255,0.08);
      border: 1px solid white;
      color: white;
    }

    .btn-outline:hover {
      background: rgba(255,255,255,0.2);
    }

    /* =========================
       6. STATUS BAR
    ========================= */

    .system-status {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      color: var(--muted);
      font-size: 11px;
      font-weight: bold;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .system-status-inner {
      min-height: 42px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .status-dot {
      display: inline-block;
      width: 7px;
      height: 7px;
      margin-right: 7px;
      border-radius: 50%;
      background: #39B96B;
    }

    /* =========================
       7. MAIN SECTIONS
    ========================= */

    .section {
      padding: 65px 0;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 16px;
      margin-bottom: 25px;
    }

    .section-title {
      font-size: clamp(25px, 3vw, 34px);
      font-weight: 900;
    }

    .section-title span {
      color: var(--accent);
    }

    .section-subtitle {
      color: var(--muted);
      margin-top: 8px;
    }

    /* =========================
       8. SEARCH BAR
    ========================= */

    .search-wrapper {
      display: flex;
      gap: 10px;
      margin-bottom: 25px;
    }

    .search-input {
      flex: 1;
      min-width: 0;
      padding: 14px 17px;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 7px;
      outline: none;
    }

    .search-input:focus {
      border-color: var(--accent);
    }

    .clear-search-btn {
      padding: 0 18px;
      border: 1px solid var(--border);
      border-radius: 7px;
      background: var(--surface2);
      color: var(--text);
      font-weight: bold;
    }

    .clear-search-btn:hover {
      background: var(--accent);
      color: white;
    }

    /* =========================
       9. GAME CARDS
    ========================= */

    .games-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 20px;
    }

    .game-card {
      overflow: hidden;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 9px;
      box-shadow: var(--shadow);
      transition: transform 0.2s, border-color 0.2s;
    }

    .game-card:hover {
      transform: translateY(-5px);
      border-color: var(--accent);
    }

    .card-image-box {
      height: 170px;
      position: relative;
      overflow: hidden;
      background: var(--surface2);
    }

    .card-image {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }

    .card-image-fallback {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      padding: 10px;
      color: var(--muted);
      font-weight: bold;
      text-align: center;
    }

    .card-body {
      padding: 16px;
    }

    .game-genre {
      color: var(--muted);
      font-size: 13px;
    }

    .game-title {
      margin: 6px 0 14px;
      font-size: 16px;
      font-weight: 900;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .game-rating {
      color: var(--accent);
      font-weight: 900;
    }

    .wishlist-btn {
      width: 38px;
      height: 36px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: var(--text);
      font-size: 21px;
    }

    .wishlist-btn:hover,
    .wishlist-btn.saved {
      background: var(--accent);
      border-color: var(--accent);
      color: white;
    }

    /* =========================
       10. EMPTY STATES
    ========================= */

    .empty-state {
      margin: 30px 0;
      padding: 55px 18px;
      text-align: center;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 9px;
    }

    .empty-state h3 {
      font-size: 22px;
      margin: 10px 0;
    }

    .empty-state p {
      color: var(--muted);
      margin-bottom: 20px;
    }

    .empty-icon {
      color: var(--accent);
      font-size: 48px;
    }

    /* =========================
       11. FOOTER
    ========================= */

    .site-footer {
      padding: 38px 15px;
      text-align: center;
      background: var(--header);
      border-top: 1px solid var(--border);
      color: white;
    }

    .footer-brand {
      color: #FF792F;
      font-size: 24px;
      font-weight: 900;
    }

    .footer-brand span {
      color: white;
    }

    .footer-tagline {
      font-weight: bold;
    }

    .footer-copy {
      color: #A7AFBA;
      font-size: 13px;
      margin-top: 8px;
    }

    .hidden {
      display: none !important;
    }

    /* =========================
       12. RESPONSIVE DESIGN
    ========================= */

    button:focus-visible,
    a:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }

    @media (max-width: 950px) {
      .games-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .header-inner {
        min-height: 68px;
      }

      .brand-logo {
        height: 47px;
        width: min(205px, 65vw);
      }

      .hero {
        min-height: 450px;
        padding: 60px 6%;
        background-position: 58% center;
      }

      .hero p {
        font-size: 17px;
      }

      .section {
        padding: 48px 0;
      }

      .games-grid {
        grid-template-columns: 1fr;
      }

      .system-status-inner {
        justify-content: center;
        padding: 9px 0;
        font-size: 9px;
      }

      .search-wrapper {
        flex-wrap: wrap;
      }

      .search-input {
        flex-basis: 100%;
      }

      .section-header {
        align-items: start;
        flex-direction: column;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>

<body>

  <!-- =========================
       HEADER
  ========================= -->

  <header class="site-header">
    <div class="container header-inner">

      <a href="#home" class="brand" id="brandLogoLink">
        <img
          src="images/logo.png"
          alt="RATING HUB Logo"
          class="brand-logo"
        >
      </a>

      <button
        type="button"
        class="menu-trigger"
        id="openMenuBtn"
        aria-label="Open navigation menu"
        aria-expanded="false"
      >
        &#8943;
      </button>

    </div>
  </header>

  <!-- =========================
       MENU OVERLAY
  ========================= -->

  <div class="menu-overlay" id="menuOverlay"></div>

  <!-- =========================
       SIDE MENU
  ========================= -->

  <aside class="side-drawer" id="sideDrawer" aria-hidden="true">

    <div class="drawer-header">
      <span class="drawer-title">RATING HUB // MENU</span>

      <button
        type="button"
        class="close-btn"
        id="closeMenuBtn"
        aria-label="Close menu"
      >
        &times;
      </button>
    </div>

    <button
      type="button"
      class="theme-toggle-btn"
      id="themeToggleBtn"
    >
      <span id="themeToggleText">Switch to Light Mode</span>
      <span id="themeToggleIcon">&#9728;</span>
    </button>

    <nav aria-label="Main Navigation">
      <ul class="nav-list">

        <li>
          <button
            type="button"
            class="nav-link active"
            id="navHomeBtn"
          >
            Home
          </button>
        </li>

        <li>
          <a href="pages/top-rated.html" class="nav-link">
            Top Rated Games
          </a>
        </li>

        <li>
          <a href="pages/compare.html" class="nav-link">
            Compare Ratings
          </a>
        </li>

        <li>
          <button
            type="button"
            class="nav-link"
            id="navWishlistBtn"
          >
            <span>Wishlist</span>
            <span class="wishlist-badge" id="wishlistCountBadge">0</span>
          </button>
        </li>

        <li>
          <a href="pages/search.html" class="nav-link">
            Search More
          </a>
        </li>

        <li>
          <a href="pages/profile.html" class="nav-link">
            Account &amp; Profile
          </a>
        </li>

      </ul>
    </nav>

  </aside>

  <!-- =========================
       MAIN CONTENT
  ========================= -->

  <main>

    <!-- HOME PAGE -->

    <div id="homeView">

      <!-- HERO -->

      <section class="hero" id="home">

        <div class="hero-content">

          <span class="hero-tag">
            RATING HUB // YOUR GAMING ARENA
          </span>

          <h1>
            YOUR NEXT
            <span>GAMING</span>
            OBSESSION
          </h1>

          <p>
            PLAY MORE. CHOOSE BETTER.
            Step into your gaming arena:
            discover standout titles, explore ratings,
            and save your next favourite to your personal wishlist.
          </p>

          <div class="hero-buttons">

            <a href="#gamesSection" class="btn btn-primary">
              Explore Games
            </a>

            <a href="pages/top-rated.html" class="btn btn-outline">
              Top Rated
            </a>

          </div>

        </div>

      </section>

      <!-- STATUS BAR -->

      <section class="system-status">
        <div class="container system-status-inner">

          <span>
            <i class="status-dot"></i>
            SYSTEM ONLINE
          </span>

          <span>RATING HUB NETWORK</span>

          <span>GAME DATABASE // 2026</span>

        </div>
      </section>

      <!-- GAMES SECTION -->

      <section class="section" id="gamesSection">

        <div class="container">

          <div class="section-header">
            <div>

              <h2 class="section-title">
                Featured <span>Games</span>
              </h2>

              <p class="section-subtitle">
                Search games or tap the heart to save them to your wishlist.
              </p>

            </div>
          </div>

          <!-- SEARCH -->

          <div class="search-wrapper">

            <input
              type="search"
              id="searchInput"
              class="search-input"
              placeholder="Search games by name..."
              aria-label="Search games by name"
            >

            <button
              type="button"
              id="clearSearchBtn"
              class="clear-search-btn"
            >
              Clear
            </button>

          </div>

          <!-- GAME CARDS ARE ADDED BY JAVASCRIPT -->

          <div class="games-grid" id="gamesGrid"></div>

          <!-- NO SEARCH RESULTS -->

          <div class="empty-state hidden" id="emptySearchState">

            <div class="empty-icon">&#128269;</div>

            <h3>No Games Found</h3>

            <p>
              We could not find a game matching your search.
              Try another title.
            </p>

            <button
              type="button"
              class="btn btn-primary"
              id="resetSearchBtn"
            >
              Show All Games
            </button>

          </div>

        </div>

      </section>

    </div>

    <!-- WISHLIST PAGE -->

    <section class="section hidden" id="wishlistView">

      <div class="container">

        <div class="section-header">

          <div>

            <h2 class="section-title">
              My <span>Wishlist</span>
            </h2>

            <p class="section-subtitle" id="wishlistSubtitle">
              Your saved games are stored automatically.
            </p>

          </div>

          <button
            type="button"
            class="btn btn-primary"
            id="backToHomeBtn"
          >
            Back to Home
          </button>

        </div>

        <div class="games-grid" id="wishlistGrid"></div>

        <!-- EMPTY WISHLIST -->

        <div class="empty-state hidden" id="emptyWishlistState">

          <div class="empty-icon">&#9825;</div>

          <h3>Your Wishlist is Empty</h3>

          <p>
            You have not saved any games yet.
            Explore the games and add your favourites.
          </p>

          <button
            type="button"
            class="btn btn-primary"
            id="exploreFromWishlistBtn"
          >
            Explore Games
          </button>

        </div>

      </div>

    </section>

  </main>

  <!-- =========================
       FOOTER
  ========================= -->

  <footer class="site-footer">

    <div class="container">

      <p class="footer-brand">
        RATING <span>HUB</span>
      </p>

      <p class="footer-tagline">
        PLAY MORE. CHOOSE BETTER.
      </p>

      <p class="footer-copy">
        &copy; 2026 RATING HUB. All rights reserved.
      </p>

    </div>

  </footer>

  <!-- =========================
       JAVASCRIPT
  ========================= -->

  <script>

    // ========================================
    // 1. GAME DATABASE
    // ========================================

    const games = [

      {
        id: "minecraft",
        name: "Minecraft",
        genre: "Sandbox / Survival",
        rating: 4.8,
        image: "images/minecraft.jpeg"
      },

      {
        id: "gta-v",
        name: "Grand Theft Auto V",
        genre: "Action / Adventure",
        rating: 4.7,
        image: "images/gtav.jpg"
      },

      {
        id: "rdr-2",
        name: "Red Dead Redemption 2",
        genre: "Action / Adventure",
        rating: 4.9,
        image: "images/Red_Dead_Redemption_II.jpg"
      },

      {
        id: "god-of-war",
        name: "God of War",
        genre: "Action RPG",
        rating: 4.9,
        image: "images/God_of_War_Ragnarök_cover.jpg"
      }

    ];


    // ========================================
    // 2. LOCAL STORAGE KEYS
    // ========================================

    const WISHLIST_STORAGE_KEY = "ratinghub_wishlist";
    const THEME_STORAGE_KEY = "ratinghub_theme";


    // ========================================
    // 3. SELECT HTML ELEMENTS
    // ========================================

    const openMenuBtn = document.getElementById("openMenuBtn");
    const closeMenuBtn = document.getElementById("closeMenuBtn");

    const sideDrawer = document.getElementById("sideDrawer");
    const menuOverlay = document.getElementById("menuOverlay");

    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeToggleText = document.getElementById("themeToggleText");
    const themeToggleIcon = document.getElementById("themeToggleIcon");

    const brandLogoLink = document.getElementById("brandLogoLink");

    const navHomeBtn = document.getElementById("navHomeBtn");
    const navWishlistBtn = document.getElementById("navWishlistBtn");

    const wishlistCountBadge = document.getElementById("wishlistCountBadge");

    const homeView = document.getElementById("homeView");
    const wishlistView = document.getElementById("wishlistView");

    const backToHomeBtn = document.getElementById("backToHomeBtn");
    const exploreFromWishlistBtn = document.getElementById("exploreFromWishlistBtn");

    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const resetSearchBtn = document.getElementById("resetSearchBtn");

    const gamesGrid = document.getElementById("gamesGrid");
    const emptySearchState = document.getElementById("emptySearchState");

    const wishlistGrid = document.getElementById("wishlistGrid");
    const emptyWishlistState = document.getElementById("emptyWishlistState");
    const wishlistSubtitle = document.getElementById("wishlistSubtitle");


    // ========================================
    // 4. WISHLIST FUNCTIONS
    // ========================================

    function getWishlist() {

      const savedData = localStorage.getItem(WISHLIST_STORAGE_KEY);

      if (!savedData) {
        return [];
      }

      try {
        return JSON.parse(savedData);
      } catch (error) {
        return [];
      }

    }


    function saveWishlist(wishlistIds) {

      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );

    }


    function isGameInWishlist(gameId) {

      const wishlist = getWishlist();

      return wishlist.includes(gameId);

    }


    function toggleWishlist(gameId) {

      let wishlist = getWishlist();

      if (wishlist.includes(gameId)) {

        wishlist = wishlist.filter(function(id) {
          return id !== gameId;
        });

      } else {

        wishlist.push(gameId);

      }

      saveWishlist(wishlist);

      updateWishlistBadge();

      renderGames(searchInput.value);

      renderWishlist();

    }


    function updateWishlistBadge() {

      const count = getWishlist().length;

      wishlistCountBadge.textContent = count;

    }


    // ========================================
    // 5. CREATE GAME CARDS
    // ========================================

    function createGameCard(game) {

      const saved = isGameInWishlist(game.id);

      const heartSymbol = saved ? "&#9829;" : "&#9825;";

      const savedClass = saved ? "saved" : "";

      const buttonLabel = saved
        ? "Remove from wishlist"
        : "Add to wishlist";


      const card = document.createElement("article");

      card.className = "game-card";


      card.innerHTML = `

        <div class="card-image-box">

          <span class="card-image-fallback">
            ${game.name}
          </span>

          <img
            src="${game.image}"
            alt="${game.name} cover"
            class="card-image"
            onerror="this.style.display='none'"
          >

        </div>

        <div class="card-body">

          <span class="game-genre">
            ${game.genre}
          </span>

          <h3 class="game-title">
            ${game.name}
          </h3>

          <div class="card-footer">

            <span class="game-rating">
              &#9733; ${game.rating.toFixed(1)} / 5
            </span>

            <button
              type="button"
              class="wishlist-btn ${savedClass}"
              aria-label="${buttonLabel}"
              aria-pressed="${saved}"
              title="${buttonLabel}"
            >
              ${heartSymbol}
            </button>

          </div>

        </div>

      `;


      const heartBtn = card.querySelector(".wishlist-btn");

      heartBtn.addEventListener("click", function() {

        toggleWishlist(game.id);

      });


      return card;

    }


    // ========================================
    // 6. DISPLAY GAMES
    // ========================================

    function renderGames(searchText) {

      const query = (searchText || "").trim().toLowerCase();

      gamesGrid.innerHTML = "";


      const matchingGames = games.filter(function(game) {

        return game.name.toLowerCase().includes(query);

      });


      if (matchingGames.length === 0) {

        emptySearchState.classList.remove("hidden");

      } else {

        emptySearchState.classList.add("hidden");

        matchingGames.forEach(function(game) {

          gamesGrid.appendChild(createGameCard(game));

        });

      }

    }


    // ========================================
    // 7. DISPLAY WISHLIST
    // ========================================

    function renderWishlist() {

      const wishlistIds = getWishlist();

      wishlistGrid.innerHTML = "";


      const savedGames = games.filter(function(game) {

        return wishlistIds.includes(game.id);

      });


      if (savedGames.length === 0) {

        emptyWishlistState.classList.remove("hidden");

        wishlistSubtitle.textContent =
          "0 games saved in your wishlist.";

      } else {

        emptyWishlistState.classList.add("hidden");

        const word = savedGames.length === 1
          ? "game"
          : "games";

        wishlistSubtitle.textContent =
          savedGames.length + " " + word +
          " saved in your wishlist.";


        savedGames.forEach(function(game) {

          wishlistGrid.appendChild(createGameCard(game));

        });

      }

    }


    // ========================================
    // 8. SWITCH BETWEEN HOME AND WISHLIST
    // ========================================

    function showView(viewName) {

      if (viewName === "wishlist") {

        homeView.classList.add("hidden");

        wishlistView.classList.remove("hidden");

        navHomeBtn.classList.remove("active");

        navWishlistBtn.classList.add("active");

        renderWishlist();

      } else {

        wishlistView.classList.add("hidden");

        homeView.classList.remove("hidden");

        navWishlistBtn.classList.remove("active");

        navHomeBtn.classList.add("active");

        renderGames(searchInput.value);

      }

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      closeMenu();

    }


    // ========================================
    // 9. SIDE MENU FUNCTIONS
    // ========================================

    function openMenu() {

      sideDrawer.classList.add("open");

      menuOverlay.classList.add("open");

      sideDrawer.setAttribute("aria-hidden", "false");

      openMenuBtn.setAttribute("aria-expanded", "true");

    }


    function closeMenu() {

      sideDrawer.classList.remove("open");

      menuOverlay.classList.remove("open");

      sideDrawer.setAttribute("aria-hidden", "true");

      openMenuBtn.setAttribute("aria-expanded", "false");

    }


    openMenuBtn.addEventListener("click", openMenu);

    closeMenuBtn.addEventListener("click", closeMenu);

    menuOverlay.addEventListener("click", closeMenu);


    document.addEventListener("keydown", function(event) {

      if (event.key === "Escape") {

        closeMenu();

      }

    });


    // ========================================
    // 10. DARK AND LIGHT MODE
    // ========================================

    function applyTheme(theme) {

      if (theme === "light") {

        document.body.classList.add("light-mode");

        themeToggleText.textContent = "Switch to Dark Mode";

        themeToggleIcon.innerHTML = "&#9790;";

      } else {

        document.body.classList.remove("light-mode");

        themeToggleText.textContent = "Switch to Light Mode";

        themeToggleIcon.innerHTML = "&#9728;";

      }

    }


    function loadSavedTheme() {

      const savedTheme =
        localStorage.getItem(THEME_STORAGE_KEY) || "dark";

      applyTheme(savedTheme);

    }


    themeToggleBtn.addEventListener("click", function() {

      const isCurrentlyLight =
        document.body.classList.contains("light-mode");

      const nextTheme = isCurrentlyLight
        ? "dark"
        : "light";

      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);

      applyTheme(nextTheme);

    });


    // ========================================
    // 11. NAVIGATION EVENT LISTENERS
    // ========================================

    brandLogoLink.addEventListener("click", function(event) {

      event.preventDefault();

      showView("home");

    });


    navHomeBtn.addEventListener("click", function() {

      showView("home");

    });


    navWishlistBtn.addEventListener("click", function() {

      showView("wishlist");

    });


    backToHomeBtn.addEventListener("click", function() {

      showView("home");

    });


    exploreFromWishlistBtn.addEventListener("click", function() {

      showView("home");

    });


    // ========================================
    // 12. SEARCH EVENT LISTENERS
    // ========================================

    searchInput.addEventListener("input", function() {

      renderGames(searchInput.value);

    });


    clearSearchBtn.addEventListener("click", function() {

      searchInput.value = "";

      renderGames("");

      searchInput.focus();

    });


    resetSearchBtn.addEventListener("click", function() {

      searchInput.value = "";

      renderGames("");

      searchInput.focus();

    });


    // ========================================
    // 13. INITIALIZE WEBSITE
    // ========================================

    loadSavedTheme();

    updateWishlistBadge();

    renderGames("");

    renderWishlist();

  </script>

</body>
</html>
adjust the image sizes

## Antigravity



## Antigravity



## Antigravity

I kept your exact structure, theme colours, `pages/...` links, and `images/...` file paths, and adjusted the image sizing in [index.html](file:///C:/Users/itach/.gemini/antigravity/scratch/rating-hub-singlefile/index.html) so every image displays cleanly across desktop, tablet, and mobile:

### What Was Adjusted
- **Header Logo (`.brand-logo`):** Changed to `height: 56px; width: auto; max-width: min(220px, 55vw);` (`46px` on mobile) so the wide logo scales naturally without empty side padding.
- **Game Cover Box (`.card-image-box` & `.card-image`):** Increased height from `170px` to `290px` on desktop (`260px` on tablet, `240px` on mobile) and added `object-position: center top;` + `z-index: 1;` so portrait game covers (*Minecraft*, *GTA V*, *Red Dead Redemption 2*, *God of War*) fit evenly without cutting off heads, and `.game-card` uses flex column alignment so card footers line up.
- **Hero Background (`.hero`):** Explicitly set `background-size: cover; background-position: center; background-repeat: no-repeat;` (`60% center` on mobile).

### Copy-Pasteable Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="RATING HUB - Play More. Choose Better.">
  <title>RATING HUB | Gaming Arena</title>

  <style>
    /* =========================
       1. THEME SETTINGS
    ========================= */

    :root {
      --bg: #101216;
      --surface: #191D24;
      --surface2: #222833;
      --text: #F4F5F7;
      --muted: #A7AFBA;
      --accent: #FF6B1A;
      --accent-hover: #E9570A;
      --border: #303743;
      --header: #0B0D11;
      --shadow: 0 10px 25px rgba(0,0,0,0.2);
    }

    body.light-mode {
      --bg: #F1F3F6;
      --surface: #FFFFFF;
      --surface2: #E8ECF1;
      --text: #171B22;
      --muted: #626D7B;
      --accent: #E95B12;
      --accent-hover: #CC4A08;
      --border: #D8DEE6;
      --header: #FFFFFF;
      --shadow: 0 10px 25px rgba(25,35,50,0.08);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: Arial, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      transition: background 0.2s, color 0.2s;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    button, input {
      font: inherit;
    }

    button {
      cursor: pointer;
    }

    .container {
      width: 90%;
      max-width: 1180px;
      margin: auto;
    }

    /* =========================
       2. HEADER
    ========================= */

    .site-header {
      background: var(--header);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-inner {
      min-height: 78px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Adjusted logo size to keep natural aspect ratio cleanly */
    .brand {
      display: inline-flex;
      align-items: center;
    }

    .brand-logo {
      height: 56px;
      width: auto;
      max-width: min(220px, 55vw);
      display: block;
      object-fit: contain;
    }

    .menu-trigger {
      width: 48px;
      height: 44px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 7px;
      color: var(--text);
      font-size: 30px;
      line-height: 1;
      transition: 0.2s;
    }

    .menu-trigger:hover {
      background: var(--accent);
      color: white;
    }

    /* =========================
       3. SIDE MENU
    ========================= */

    .menu-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      z-index: 200;
    }

    .menu-overlay.open {
      display: block;
    }

    .side-drawer {
      position: fixed;
      top: 0;
      right: -340px;
      width: min(320px, 86vw);
      height: 100vh;
      padding: 25px;
      background: var(--surface);
      border-left: 1px solid var(--border);
      z-index: 300;
      transition: right 0.3s ease;
      overflow-y: auto;
    }

    .side-drawer.open {
      right: 0;
    }

    .drawer-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
    }

    .drawer-title {
      color: var(--accent);
      font-size: 18px;
      font-weight: 900;
    }

    .close-btn {
      border: none;
      background: transparent;
      color: var(--text);
      font-size: 30px;
    }

    .theme-toggle-btn {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 12px;
      margin-bottom: 20px;
      border: none;
      border-radius: 6px;
      background: var(--accent);
      color: white;
      font-weight: bold;
    }

    .nav-list {
      list-style: none;
    }

    .nav-list li {
      margin-bottom: 8px;
    }

    .nav-link {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 12px;
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--border);
      color: var(--text);
      text-align: left;
      font-weight: bold;
      border-radius: 5px;
    }

    .nav-link:hover,
    .nav-link.active {
      background: var(--surface2);
      color: var(--accent);
    }

    .wishlist-badge {
      background: var(--accent);
      color: white;
      padding: 1px 8px;
      border-radius: 20px;
      font-size: 12px;
    }

    /* =========================
       4. HERO SECTION
    ========================= */

    .hero {
      min-height: 500px;
      padding: 80px 8%;
      display: flex;
      align-items: center;
      background-image:
        linear-gradient(
          90deg,
          rgba(9,12,17,0.96),
          rgba(9,12,17,0.78),
          rgba(9,12,17,0.25)
        ),
        url("https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1800");
      background-position: center;
      background-size: cover;
      background-repeat: no-repeat;
    }

    .hero-content {
      max-width: 680px;
    }

    .hero-tag {
      color: #FF9A5F;
      font-size: 12px;
      font-weight: bold;
      letter-spacing: 3px;
    }

    .hero h1 {
      color: white;
      font-size: clamp(38px, 6vw, 68px);
      line-height: 1.08;
      font-weight: 900;
      margin: 20px 0;
      text-transform: uppercase;
    }

    .hero h1 span {
      color: #FF792F;
    }

    .hero p {
      max-width: 540px;
      color: #E0E4E9;
      font-size: 19px;
      line-height: 1.7;
    }

    .hero-buttons {
      display: flex;
      gap: 13px;
      flex-wrap: wrap;
      margin-top: 28px;
    }

    /* =========================
       5. BUTTONS
    ========================= */

    .btn {
      display: inline-block;
      padding: 13px 21px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
      transition: 0.2s;
    }

    .btn:hover {
      transform: translateY(-2px);
    }

    .btn-primary {
      background: var(--accent);
      border: 1px solid var(--accent);
      color: white;
    }

    .btn-primary:hover {
      background: var(--accent-hover);
    }

    .btn-outline {
      background: rgba(255,255,255,0.08);
      border: 1px solid white;
      color: white;
    }

    .btn-outline:hover {
      background: rgba(255,255,255,0.2);
    }

    /* =========================
       6. STATUS BAR
    ========================= */

    .system-status {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      color: var(--muted);
      font-size: 11px;
      font-weight: bold;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .system-status-inner {
      min-height: 42px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .status-dot {
      display: inline-block;
      width: 7px;
      height: 7px;
      margin-right: 7px;
      border-radius: 50%;
      background: #39B96B;
    }

    /* =========================
       7. MAIN SECTIONS
    ========================= */

    .section {
      padding: 65px 0;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 16px;
      margin-bottom: 25px;
    }

    .section-title {
      font-size: clamp(25px, 3vw, 34px);
      font-weight: 900;
    }

    .section-title span {
      color: var(--accent);
    }

    .section-subtitle {
      color: var(--muted);
      margin-top: 8px;
    }

    /* =========================
       8. SEARCH BAR
    ========================= */

    .search-wrapper {
      display: flex;
      gap: 10px;
      margin-bottom: 25px;
    }

    .search-input {
      flex: 1;
      min-width: 0;
      padding: 14px 17px;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 7px;
      outline: none;
    }

    .search-input:focus {
      border-color: var(--accent);
    }

    .clear-search-btn {
      padding: 0 18px;
      border: 1px solid var(--border);
      border-radius: 7px;
      background: var(--surface2);
      color: var(--text);
      font-weight: bold;
    }

    .clear-search-btn:hover {
      background: var(--accent);
      color: white;
    }

    /* =========================
       9. GAME CARDS
    ========================= */

    .games-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 20px;
    }

    .game-card {
      overflow: hidden;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 9px;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      transition: transform 0.2s, border-color 0.2s;
    }

    .game-card:hover {
      transform: translateY(-5px);
      border-color: var(--accent);
    }

    /* Adjusted cover image box for portrait/box-art game covers */
    .card-image-box {
      height: 290px;
      position: relative;
      overflow: hidden;
      background: var(--surface2);
    }

    .card-image {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
      object-position: center top;
    }

    .card-image-fallback {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      padding: 10px;
      color: var(--muted);
      font-weight: bold;
      text-align: center;
    }

    .card-body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .game-genre {
      color: var(--muted);
      font-size: 13px;
    }

    .game-title {
      margin: 6px 0 14px;
      font-size: 16px;
      font-weight: 900;
    }

    .card-footer {
      margin-top: auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .game-rating {
      color: var(--accent);
      font-weight: 900;
    }

    .wishlist-btn {
      width: 38px;
      height: 36px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: var(--text);
      font-size: 21px;
    }

    .wishlist-btn:hover,
    .wishlist-btn.saved {
      background: var(--accent);
      border-color: var(--accent);
      color: white;
    }

    /* =========================
       10. EMPTY STATES
    ========================= */

    .empty-state {
      margin: 30px 0;
      padding: 55px 18px;
      text-align: center;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 9px;
    }

    .empty-state h3 {
      font-size: 22px;
      margin: 10px 0;
    }

    .empty-state p {
      color: var(--muted);
      margin-bottom: 20px;
    }

    .empty-icon {
      color: var(--accent);
      font-size: 48px;
    }

    /* =========================
       11. FOOTER
    ========================= */

    .site-footer {
      padding: 38px 15px;
      text-align: center;
      background: var(--header);
      border-top: 1px solid var(--border);
      color: white;
    }

    .footer-brand {
      color: #FF792F;
      font-size: 24px;
      font-weight: 900;
    }

    .footer-brand span {
      color: white;
    }

    .footer-tagline {
      font-weight: bold;
    }

    .footer-copy {
      color: #A7AFBA;
      font-size: 13px;
      margin-top: 8px;
    }

    .hidden {
      display: none !important;
    }

    /* =========================
       12. RESPONSIVE DESIGN
    ========================= */

    button:focus-visible,
    a:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }

    @media (max-width: 950px) {
      .games-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .card-image-box {
        height: 260px;
      }
    }

    @media (max-width: 600px) {
      .header-inner {
        min-height: 68px;
      }

      .brand-logo {
        height: 46px;
        max-width: min(190px, 60vw);
      }

      .hero {
        min-height: 430px;
        padding: 60px 6%;
        background-position: 60% center;
      }

      .hero p {
        font-size: 17px;
      }

      .section {
        padding: 48px 0;
      }

      .games-grid {
        grid-template-columns: 1fr;
      }

      .card-image-box {
        height: 240px;
      }

      .system-status-inner {
        justify-content: center;
        padding: 9px 0;
        font-size: 9px;
      }

      .search-wrapper {
        flex-wrap: wrap;
      }

      .search-input {
        flex-basis: 100%;
      }

      .section-header {
        align-items: start;
        flex-direction: column;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>

<body>

  <!-- =========================
       HEADER
  ========================= -->

  <header class="site-header">
    <div class="container header-inner">

      <a href="#home" class="brand" id="brandLogoLink">
        <img
          src="images/logo.png"
          alt="RATING HUB Logo"
          class="brand-logo"
        >
      </a>

      <button
        type="button"
        class="menu-trigger"
        id="openMenuBtn"
        aria-label="Open navigation menu"
        aria-expanded="false"
      >
        &#8943;
      </button>

    </div>
  </header>

  <!-- =========================
       MENU OVERLAY
  ========================= -->

  <div class="menu-overlay" id="menuOverlay"></div>

  <!-- =========================
       SIDE MENU
  ========================= -->

  <aside class="side-drawer" id="sideDrawer" aria-hidden="true">

    <div class="drawer-header">
      <span class="drawer-title">RATING HUB // MENU</span>

      <button
        type="button"
        class="close-btn"
        id="closeMenuBtn"
        aria-label="Close menu"
      >
        &times;
      </button>
    </div>

    <button
      type="button"
      class="theme-toggle-btn"
      id="themeToggleBtn"
    >
      <span id="themeToggleText">Switch to Light Mode</span>
      <span id="themeToggleIcon">&#9728;</span>
    </button>

    <nav aria-label="Main Navigation">
      <ul class="nav-list">

        <li>
          <button
            type="button"
            class="nav-link active"
            id="navHomeBtn"
          >
            Home
          </button>
        </li>

        <li>
          <a href="pages/top-rated.html" class="nav-link">
            Top Rated Games
          </a>
        </li>

        <li>
          <a href="pages/compare.html" class="nav-link">
            Compare Ratings
          </a>
        </li>

        <li>
          <button
            type="button"
            class="nav-link"
            id="navWishlistBtn"
          >
            <span>Wishlist</span>
            <span class="wishlist-badge" id="wishlistCountBadge">0</span>
          </button>
        </li>

        <li>
          <a href="pages/search.html" class="nav-link">
            Search More
          </a>
        </li>

        <li>
          <a href="pages/profile.html" class="nav-link">
            Account &amp; Profile
          </a>
        </li>

      </ul>
    </nav>

  </aside>

  <!-- =========================
       MAIN CONTENT
  ========================= -->

  <main>

    <!-- HOME PAGE -->

    <div id="homeView">

      <!-- HERO -->

      <section class="hero" id="home">

        <div class="hero-content">

          <span class="hero-tag">
            RATING HUB // YOUR GAMING ARENA
          </span>

          <h1>
            YOUR NEXT
            <span>GAMING</span>
            OBSESSION
          </h1>

          <p>
            PLAY MORE. CHOOSE BETTER.
            Step into your gaming arena:
            discover standout titles, explore ratings,
            and save your next favourite to your personal wishlist.
          </p>

          <div class="hero-buttons">

            <a href="#gamesSection" class="btn btn-primary">
              Explore Games
            </a>

            <a href="pages/top-rated.html" class="btn btn-outline">
              Top Rated
            </a>

          </div>

        </div>

      </section>

      <!-- STATUS BAR -->

      <section class="system-status">
        <div class="container system-status-inner">

          <span>
            <i class="status-dot"></i>
            SYSTEM ONLINE
          </span>

          <span>RATING HUB NETWORK</span>

          <span>GAME DATABASE // 2026</span>

        </div>
      </section>

      <!-- GAMES SECTION -->

      <section class="section" id="gamesSection">

        <div class="container">

          <div class="section-header">
            <div>

              <h2 class="section-title">
                Featured <span>Games</span>
              </h2>

              <p class="section-subtitle">
                Search games or tap the heart to save them to your wishlist.
              </p>

            </div>
          </div>

          <!-- SEARCH -->

          <div class="search-wrapper">

            <input
              type="search"
              id="searchInput"
              class="search-input"
              placeholder="Search games by name..."
              aria-label="Search games by name"
            >

            <button
              type="button"
              id="clearSearchBtn"
              class="clear-search-btn"
            >
              Clear
            </button>

          </div>

          <!-- GAME CARDS ARE ADDED BY JAVASCRIPT -->

          <div class="games-grid" id="gamesGrid"></div>

          <!-- NO SEARCH RESULTS -->

          <div class="empty-state hidden" id="emptySearchState">

            <div class="empty-icon">&#128269;</div>

            <h3>No Games Found</h3>

            <p>
              We could not find a game matching your search.
              Try another title.
            </p>

            <button
              type="button"
              class="btn btn-primary"
              id="resetSearchBtn"
            >
              Show All Games
            </button>

          </div>

        </div>

      </section>

    </div>

    <!-- WISHLIST PAGE -->

    <section class="section hidden" id="wishlistView">

      <div class="container">

        <div class="section-header">

          <div>

            <h2 class="section-title">
              My <span>Wishlist</span>
            </h2>

            <p class="section-subtitle" id="wishlistSubtitle">
              Your saved games are stored automatically.
            </p>

          </div>

          <button
            type="button"
            class="btn btn-primary"
            id="backToHomeBtn"
          >
            Back to Home
          </button>

        </div>

        <div class="games-grid" id="wishlistGrid"></div>

        <!-- EMPTY WISHLIST -->

        <div class="empty-state hidden" id="emptyWishlistState">

          <div class="empty-icon">&#9825;</div>

          <h3>Your Wishlist is Empty</h3>

          <p>
            You have not saved any games yet.
            Explore the games and add your favourites.
          </p>

          <button
            type="button"
            class="btn btn-primary"
            id="exploreFromWishlistBtn"
          >
            Explore Games
          </button>

        </div>

      </div>

    </section>

  </main>

  <!-- =========================
       FOOTER
  ========================= -->

  <footer class="site-footer">

    <div class="container">

      <p class="footer-brand">
        RATING <span>HUB</span>
      </p>

      <p class="footer-tagline">
        PLAY MORE. CHOOSE BETTER.
      </p>

      <p class="footer-copy">
        &copy; 2026 RATING HUB. All rights reserved.
      </p>

    </div>

  </footer>

  <!-- =========================
       JAVASCRIPT
  ========================= -->

  <script>

    // ========================================
    // 1. GAME DATABASE
    // ========================================

    const games = [

      {
        id: "minecraft",
        name: "Minecraft",
        genre: "Sandbox / Survival",
        rating: 4.8,
        image: "images/minecraft.jpeg"
      },

      {
        id: "gta-v",
        name: "Grand Theft Auto V",
        genre: "Action / Adventure",
        rating: 4.7,
        image: "images/gtav.jpg"
      },

      {
        id: "rdr-2",
        name: "Red Dead Redemption 2",
        genre: "Action / Adventure",
        rating: 4.9,
        image: "images/Red_Dead_Redemption_II.jpg"
      },

      {
        id: "god-of-war",
        name: "God of War",
        genre: "Action RPG",
        rating: 4.9,
        image: "images/God_of_War_Ragnarök_cover.jpg"
      }

    ];


    // ========================================
    // 2. LOCAL STORAGE KEYS
    // ========================================

    const WISHLIST_STORAGE_KEY = "ratinghub_wishlist";
    const THEME_STORAGE_KEY = "ratinghub_theme";


    // ========================================
    // 3. SELECT HTML ELEMENTS
    // ========================================

    const openMenuBtn = document.getElementById("openMenuBtn");
    const closeMenuBtn = document.getElementById("closeMenuBtn");

    const sideDrawer = document.getElementById("sideDrawer");
    const menuOverlay = document.getElementById("menuOverlay");

    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeToggleText = document.getElementById("themeToggleText");
    const themeToggleIcon = document.getElementById("themeToggleIcon");

    const brandLogoLink = document.getElementById("brandLogoLink");

    const navHomeBtn = document.getElementById("navHomeBtn");
    const navWishlistBtn = document.getElementById("navWishlistBtn");

    const wishlistCountBadge = document.getElementById("wishlistCountBadge");

    const homeView = document.getElementById("homeView");
    const wishlistView = document.getElementById("wishlistView");

    const backToHomeBtn = document.getElementById("backToHomeBtn");
    const exploreFromWishlistBtn = document.getElementById("exploreFromWishlistBtn");

    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const resetSearchBtn = document.getElementById("resetSearchBtn");

    const gamesGrid = document.getElementById("gamesGrid");
    const emptySearchState = document.getElementById("emptySearchState");

    const wishlistGrid = document.getElementById("wishlistGrid");
    const emptyWishlistState = document.getElementById("emptyWishlistState");
    const wishlistSubtitle = document.getElementById("wishlistSubtitle");


    // ========================================
    // 4. WISHLIST FUNCTIONS
    // ========================================

    function getWishlist() {

      const savedData = localStorage.getItem(WISHLIST_STORAGE_KEY);

      if (!savedData) {
        return [];
      }

      try {
        return JSON.parse(savedData);
      } catch (error) {
        return [];
      }

    }


    function saveWishlist(wishlistIds) {

      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );

    }


    function isGameInWishlist(gameId) {

      const wishlist = getWishlist();

      return wishlist.includes(gameId);

    }


    function toggleWishlist(gameId) {

      let wishlist = getWishlist();

      if (wishlist.includes(gameId)) {

        wishlist = wishlist.filter(function(id) {
          return id !== gameId;
        });

      } else {

        wishlist.push(gameId);

      }

      saveWishlist(wishlist);

      updateWishlistBadge();

      renderGames(searchInput.value);

      renderWishlist();

    }


    function updateWishlistBadge() {

      const count = getWishlist().length;

      wishlistCountBadge.textContent = count;

    }


    // ========================================
    // 5. CREATE GAME CARDS
    // ========================================

    function createGameCard(game) {

      const saved = isGameInWishlist(game.id);

      const heartSymbol = saved ? "&#9829;" : "&#9825;";

      const savedClass = saved ? "saved" : "";

      const buttonLabel = saved
        ? "Remove from wishlist"
        : "Add to wishlist";


      const card = document.createElement("article");

      card.className = "game-card";


      card.innerHTML = `

        <div class="card-image-box">

          <span class="card-image-fallback">
            ${game.name}
          </span>

          <img
            src="${game.image}"
            alt="${game.name} cover"
            class="card-image"
            onerror="this.style.display='none'"
          >

        </div>

        <div class="card-body">

          <span class="game-genre">
            ${game.genre}
          </span>

          <h3 class="game-title">
            ${game.name}
          </h3>

          <div class="card-footer">

            <span class="game-rating">
              &#9733; ${game.rating.toFixed(1)} / 5
            </span>

            <button
              type="button"
              class="wishlist-btn ${savedClass}"
              aria-label="${buttonLabel}"
              aria-pressed="${saved}"
              title="${buttonLabel}"
            >
              ${heartSymbol}
            </button>

          </div>

        </div>

      `;


      const heartBtn = card.querySelector(".wishlist-btn");

      heartBtn.addEventListener("click", function() {

        toggleWishlist(game.id);

      });


      return card;

    }


    // ========================================
    // 6. DISPLAY GAMES
    // ========================================

    function renderGames(searchText) {

      const query = (searchText || "").trim().toLowerCase();

      gamesGrid.innerHTML = "";


      const matchingGames = games.filter(function(game) {

        return game.name.toLowerCase().includes(query);

      });


      if (matchingGames.length === 0) {

        emptySearchState.classList.remove("hidden");

      } else {

        emptySearchState.classList.add("hidden");

        matchingGames.forEach(function(game) {

          gamesGrid.appendChild(createGameCard(game));

        });

      }

    }


    // ========================================
    // 7. DISPLAY WISHLIST
    // ========================================

    function renderWishlist() {

      const wishlistIds = getWishlist();

      wishlistGrid.innerHTML = "";


      const savedGames = games.filter(function(game) {

        return wishlistIds.includes(game.id);

      });


      if (savedGames.length === 0) {

        emptyWishlistState.classList.remove("hidden");

        wishlistSubtitle.textContent =
          "0 games saved in your wishlist.";

      } else {

        emptyWishlistState.classList.add("hidden");

        const word = savedGames.length === 1
          ? "game"
          : "games";

        wishlistSubtitle.textContent =
          savedGames.length + " " + word +
          " saved in your wishlist.";


        savedGames.forEach(function(game) {

          wishlistGrid.appendChild(createGameCard(game));

        });

      }

    }


    // ========================================
    // 8. SWITCH BETWEEN HOME AND WISHLIST
    // ========================================

    function showView(viewName) {

      if (viewName === "wishlist") {

        homeView.classList.add("hidden");

        wishlistView.classList.remove("hidden");

        navHomeBtn.classList.remove("active");

        navWishlistBtn.classList.add("active");

        renderWishlist();

      } else {

        wishlistView.classList.add("hidden");

        homeView.classList.remove("hidden");

        navWishlistBtn.classList.remove("active");

        navHomeBtn.classList.add("active");

        renderGames(searchInput.value);

      }

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      closeMenu();

    }


    // ========================================
    // 9. SIDE MENU FUNCTIONS
    // ========================================

    function openMenu() {

      sideDrawer.classList.add("open");

      menuOverlay.classList.add("open");

      sideDrawer.setAttribute("aria-hidden", "false");

      openMenuBtn.setAttribute("aria-expanded", "true");

    }


    function closeMenu() {

      sideDrawer.classList.remove("open");

      menuOverlay.classList.remove("open");

      sideDrawer.setAttribute("aria-hidden", "true");

      openMenuBtn.setAttribute("aria-expanded", "false");

    }


    openMenuBtn.addEventListener("click", openMenu);

    closeMenuBtn.addEventListener("click", closeMenu);

    menuOverlay.addEventListener("click", closeMenu);


    document.addEventListener("keydown", function(event) {

      if (event.key === "Escape") {

        closeMenu();

      }

    });


    // ========================================
    // 10. DARK AND LIGHT MODE
    // ========================================

    function applyTheme(theme) {

      if (theme === "light") {

        document.body.classList.add("light-mode");

        themeToggleText.textContent = "Switch to Dark Mode";

        themeToggleIcon.innerHTML = "&#9790;";

      } else {

        document.body.classList.remove("light-mode");

        themeToggleText.textContent = "Switch to Light Mode";

        themeToggleIcon.innerHTML = "&#9728;";

      }

    }


    function loadSavedTheme() {

      const savedTheme =
        localStorage.getItem(THEME_STORAGE_KEY) || "dark";

      applyTheme(savedTheme);

    }


    themeToggleBtn.addEventListener("click", function() {

      const isCurrentlyLight =
        document.body.classList.contains("light-mode");

      const nextTheme = isCurrentlyLight
        ? "dark"
        : "light";

      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);

      applyTheme(nextTheme);

    });


    // ========================================
    // 11. NAVIGATION EVENT LISTENERS
    // ========================================

    brandLogoLink.addEventListener("click", function(event) {

      event.preventDefault();

      showView("home");

    });


    navHomeBtn.addEventListener("click", function() {

      showView("home");

    });


    navWishlistBtn.addEventListener("click", function() {

      showView("wishlist");

    });


    backToHomeBtn.addEventListener("click", function() {

      showView("home");

    });


    exploreFromWishlistBtn.addEventListener("click", function() {

      showView("home");

    });


    // ========================================
    // 12. SEARCH EVENT LISTENERS
    // ========================================

    searchInput.addEventListener("input", function() {

      renderGames(searchInput.value);

    });


    clearSearchBtn.addEventListener("click", function() {

      searchInput.value = "";

      renderGames("");

      searchInput.focus();

    });


    resetSearchBtn.addEventListener("click", function() {

      searchInput.value = "";

      renderGames("");

      searchInput.focus();

    });


    // ========================================
    // 13. INITIALIZE WEBSITE
    // ========================================

    loadSavedTheme();

    updateWishlistBadge();

    renderGames("");

    renderWishlist();

  </script>

</body>
</html>
```

*(Verified after the final edit: `0` missing HTML IDs for `getElementById`, balanced CSS braces `95/95`, JS braces `59/59`, and JS parentheses `156/156`. Open it in your browser next to your `images/` folder to check the live image crops.)*

## User

Export this entire conversation into a Markdown (.md) file. Include all my prompts and your responses in chronological order. Preserve code blocks, technical explanations, and important context. Save the file in my current project folder.


<USER_SETTINGS_CHANGE>
The user changed setting `Model Selection` from Gemini 4 Hydrogen (High) to Claude Sonnet 4.6 (Thinking). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
</USER_SETTINGS_CHANGE>

## Antigravity



