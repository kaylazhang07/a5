import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from  '@angular/router';
import { MealApi } from '../../services/meal-api';
import { Meal } from '../../models/meal';

@Component({
  imports: [RouterLink],
  selector: 'app-recipe-detail',
  styleUrl: './recipe-detail.css',
  templateUrl: './recipe-detail.html',
})
export class RecipeDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(MealApi);
  meal = signal<Meal | null>(null);
  ingredients = signal<string[]>([]);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.api.getById(id).subscribe(meal => {
      this.meal.set(meal);
      if(!meal) return;
      const list: string[] =[];
      for (let i = 1; i<=20; i++){
        const ingredient = meal[`strIngredient${i}`]?.trim();
        const amount = meal[`strMeasure${i}`]?.trim() ?? '';
        if(ingredient) list.push(`${amount} ${ingredient}`.trim());
      }
      this.ingredients.set(list);
    });
  }
}


