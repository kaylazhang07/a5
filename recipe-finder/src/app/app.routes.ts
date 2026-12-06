import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { RecipeDetail } from './pages/recipe-detail/recipe-detail';
import { Categories } from './pages/categories/categories';

export const routes: Routes = [
    {path: '', component: Home, title: 'Recipe Finder'},
    {path: 'recipe/:id', component: RecipeDetail, title: 'Recipe | Recipe Finder'},
    {path: 'categories', component: Categories, title: 'Categories | Recipe Finder'}, 
    {path: '**', redirectTo: ''},
];

