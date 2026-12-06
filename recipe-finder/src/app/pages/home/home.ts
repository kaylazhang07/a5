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

  search(){
    const q = this.query.trimEnd();
    if (!q) return; 
    this.loading.set(true);
    this.api.searchByName(q).subscribe(results => {
      this.meals.set(results);
      this.searched.set(true);
      this.loading.set(false);
    })
  }
}
