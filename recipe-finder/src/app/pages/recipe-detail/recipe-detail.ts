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
  steps = signal<string[]>([]);
  loading = signal(true);
  error = signal(false);
  notFound = signal(false);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.api.getById(id).subscribe({
      next: (meal) => {
        this.loading.set(false);
        this.meal.set(meal);
        if (!meal) {
          this.notFound.set(true);
          return;
        }
        const list: string[] = [];
        for (let i = 1; i <= 20; i++) {
          const ingredient = meal[`strIngredient${i}`]?.trim();

          const amount = meal[`strMeasure${i}`]?.trim() ?? '';
          if (ingredient) list.push(`${amount} ${ingredient}`.trim());
        }
        this.ingredients.set(list);

        const steps = (meal.strInstructions ?? '').split(/\r?\n/).map(line => line.trim())
        .map(line => line.replace(/^(step\s*)?\d+[.):]\s*/i, ''))
        .filter(line => {
          if (!line) return false;
          const bare = line.replace(/[^a-z0-9]/gi,'');
          return !/^(step)?\d+$/i.test(bare);
        });
        this.steps.set(steps);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
      },
    });
  }
}
