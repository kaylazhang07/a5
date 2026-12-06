import {Injectable, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Observable, map } from 'rxjs';
import {Meal, Category} from '../models/meal';

const BASE = 'https://www.themealdb.com/api/json/v1/1';

@Injectable({ providedIn: 'root' })
export class MealApi {
    private http = inject(HttpClient);

    searchByName(name: string): Observable<Meal[]>{
        return this.http.get<{ meals: Meal[] | null}>(`${BASE}/search.php?s=${encodeURIComponent(name)}`)
        .pipe(map(res => res.meals ?? []));
    }

    getById(id: string): Observable<Meal | null>{
        return this.http.get<{ meals: Meal[] | null}>(`${BASE}/lookup.php?i=${id}`)
        .pipe(map(res => res.meals?.[0] ?? null));
    }

    getCategories(): Observable<Category[]>{
        return this.http.get<{ categories: Category[] }>(`${BASE}/categories.php`)
        .pipe(map(res => res.categories));
    }

    
    filterByCategory(category: string): Observable<Meal[]>{
        return this.http.get<{ meals: Meal[] | null}>(`${BASE}/filter.php?c=${encodeURIComponent(category)}`)
        .pipe(map(res => res.meals ?? []));
    }
}
