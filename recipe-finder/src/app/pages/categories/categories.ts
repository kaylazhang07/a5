import { Component, OnInit, inject, signal } from '@angular/core';
import { MealApi } from '../../services/meal-api';
import { Meal, Category } from '../../models/meal';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  imports: [RecipeCard],
  selector: 'app-categories',
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {
  private api = inject(MealApi);

  categories = signal<Category[]>([]);
  loadingCategories = signal(false);
  categoriesError = signal(false);

  selected = signal<string | null>(null);
  meals = signal<Meal[]>([]);
  loadingMeals = signal(false);
  mealsError = signal(false);

  ngOnInit() {
    this.loadingCategories.set(true);
    this.api.getCategories().subscribe({
      next: (cats) => {
        this.categories.set(cats);
        this.loadingCategories.set(false);
      },
      error: () => {
        this.categoriesError.set(true);
        this.loadingCategories.set(false);
      },
    });
  }

  selectCategory(name: string) {
    this.selected.set(name);
    this.meals.set([]);
    this.mealsError.set(false);
    this.loadingMeals.set(true);
    this.api.filterByCategory(name).subscribe({
      next: (results) => {
        this.meals.set(results);
        this.loadingMeals.set(false);
      },
      error: () => {
        this.mealsError.set(true);
        this.loadingMeals.set(false);
      },
    });
  }

  clearSelection() {
    this.selected.set(null);
    this.meals.set([]);
    this.mealsError.set(false);
  }
}
