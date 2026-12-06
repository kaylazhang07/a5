import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meal } from '../../models/meal';

@Component({
  selector: 'app-recipe-card',
  imports: [RouterLink],
  styleUrl: './recipe-card.css',
  templateUrl: './recipe-card.html',
})
export class RecipeCard {
  meal = input.required<Meal>();
}
