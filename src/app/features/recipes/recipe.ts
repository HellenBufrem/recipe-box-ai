import { Injectable, signal } from '@angular/core';
import { RecipeModel } from './models';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private readonly apiUrl = 'http://localhost:3000/recipes';
  private readonly _recipes = signal<RecipeModel[]>([]);

  // Expondo o sinal somente leitura para os componentes
  readonly recipes = this._recipes.asReadonly();

  constructor() {
    this.loadRecipes();
  }

  // Busca todas as receitas do json-server via GET
  async loadRecipes(): Promise<void> {
    try {
      const res = await fetch(this.apiUrl);
      if (!res.ok) {
        throw new Error('Failed to fetch recipes: status ' + res.status);
      }
      const data = await res.json();
      this._recipes.set(data);
    } catch (err) {
      console.error('Error loading recipes:', err);
    }
  }

  // Envia uma nova receita ao json-server via POST
  async addRecipe(recipe: Omit<RecipeModel, 'id'>): Promise<void> {
    try {
      const res = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(recipe)
      });
      if (!res.ok) {
        throw new Error('Failed to save recipe: status ' + res.status);
      }
      // Recarrega as receitas do backend para sincronizar o estado
      await this.loadRecipes();
    } catch (err) {
      console.error('Error adding recipe:', err);
    }
  }
}
