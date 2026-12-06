import { Component, inject, signal } from '@angular/core';
import { FormsModule } from  '@angular/forms';
import { MealApi } from '../../services/meal-api';
import { Meal } from '../../models/meal';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  imports: [FormsModule, RecipeCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private api = inject(MealApi);
  query = '';
  meals = signal<Meal[]>([]);
  searched = signal(false);
  loading = signal(false);
  error = signal(false);
  lastQuery = signal('');

  search(){
    const q = this.query.trim();
    if (!q) return;
    this.loading.set(true);
    this.error.set(false);
    this.lastQuery.set(q);
    this.api.searchByName(q).subscribe({
      next: results => {
        this.meals.set(results);
        this.searched.set(true);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
        this.searched.set(true);
        this.meals.set([]);
      },
    });
  }
}
