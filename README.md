# A5
## Authors
Names: Kayla Zhang

Emails: kaylaz2@uci.edu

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



4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

TheMealDB API documentation: https://www.themealdb.com/api.php
Angular documentation: https://angular.dev, https://angular.dev/guide/http, https://angular.dev/api/core/inject, 
Boostrap docuemntation: https://getbootstrap.com/docs/5.3


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

*/10
- */1 Styling
- */1 Re-used Component
- */1 Multiple pages
- */2 Interactivity
- */3 Advanced feature
- */2 Use of design/ accessibility principle (1 base + 1 bonus)
- */2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.



### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

RecipeCard component (components/recipe-card) shows a recipe's photo and nameand links it to its detail page. It's reused on both the search result page and categories page
Navbar component is shown on every page and links between them, highlighting page you're currenlty on.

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


