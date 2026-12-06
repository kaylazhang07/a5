# A5
## Authors
Names: Kayla Zhang, Michelle Makhija

Emails: kaylaz2@uci.edu, makhijam@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?

Angular (v22) as a website, Bootstrap 5 for layout and UI components

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

Requires NOde.js with Angular CLI (npm install -g @angular/cli)
1. cd recipe-finder
2. npm install
3. ng serve
4. Open http://localhost:4200 in browser

3. How long, in hours, did it take you to complete this assignment?
8


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

TheMealDB API documentation: https://www.themealdb.com/api.php
Angular documentation: https://angular.dev, https://angular.dev/guide/http, https://angular.dev/api/core/inject, 
Boostrap docuemntation: https://getbootstrap.com/docs/5.3


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
none other than teammates.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

We replaced Bootstrap's default look with a warm, food-inspired theme built on CSS custom properties. Our color scheme uses a terracotta/tomato primary (#e2572b) with a cream background (#fbf6ef) and a sage-green accent (#4f7a4f), applied across the navbar, buttons, links, form inputs, and category/recipe cards. For fonts we pull in two Google Fonts: Fraunces (a display serif) for all headings and the brand, paired with Nunito Sans for readable body text. Our other CSS property is the box model and transitions on the recipe/category cards: each card has rounded corners, a soft box-shadow, and a hover "lift" (translateY + a stronger shadow on hover/focus) so results feel tactile instead of like plain Bootstrap cards.



### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

RecipeCard component (components/recipe-card) shows a recipe's photo and nameand links it to its detail page. It's reused on both the search result page and categories page
Navbar component is shown on every page and links between them, highlighting page you're currenlty on.
Footer component (components/footer) is also shown on every page and credits TheMealDB API with a link.

9. pages.

The app has three pages using Angular routing. 
Search page (/) for finding recipes by name, a Recipe Detail page (/recipe/:id) showing a recipe's photo, category, cuisine, ingredient list and instructions, and a Categories page (/categories) for browsing recipes by type. 

10. interactive feature(s).

Users can type a recipe name into the search bar and get matching recipes as cards with a loading message for results and "no recipes found" message if no recipes are found. On the Cateogires page, users pick a categorybutton to filter recipes by type. CLicking any recipe card opens its full recipe. 

### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

Our app fetches live data from TheMealDB public API, which supports CORS and doesn't need authorization or an API key. All API calls go through an Angular service (services/meal-api.ts), which uses four endpoints. These include search.php to serach recipes by name, lookup.php to load one recipe's full details, categories.php to list recipe categories, and filter.php to get recipes in a category. The service additionally handles the API returning null when nothing matches, so the pages on our app show a friendly error message instead of reaking. This feature is particularly useful and meaningful for the user because instead of a small hard-coded list (which may not be able to capture the diverse flavors of the world), users can search hundreds of real recipes from many cuisines and see complete ingridnet lists and step-by-step instructions. Especially for cooking websites and apps, cooking difficulty and accesibility to ingredients is useful. 

### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

We prioritized accessibility, specifically support for screen-reader users. This mattered for our app because it is driven by asynchronous searching and filtering: a sighted user sees cards appear after they hit "Search" or tap a category, but a blind user navigating with a screen reader gets no feedback that anything changed on the page. To solve this, our search and categories pages include visually-hidden ARIA live regions (role="status" aria-live="polite") that announce results as they load, for example, "12 recipes found for chicken" or "8 recipes found in Seafood," so the user hears the outcome of their action without having to hunt around the page. We also added a "Skip to main content" link as the first focusable element so keyboard and screen-reader users can jump past the navbar on every page, gave all interactive elements clear visible focus outlines (:focus-visible), made the mobile menu button report its state with aria-expanded, and marked the brand logo and other decorative images with empty alt text so they aren't read aloud as noise while every recipe photo keeps a descriptive alt. Finally, we respect prefers-reduced-motion by disabling our hover animations for users who are sensitive to motion. Together these choices make the app usable, not just visible, for people relying on assistive technology. The recipe instructions are rendered as a numbered lists instead of one block of text, so screen readers announce how mnay steps there are and read them one at a time. Loading and error messages use status and alert so they are annouced automatically. 