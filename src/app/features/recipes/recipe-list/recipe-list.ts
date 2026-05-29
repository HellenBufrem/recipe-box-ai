import { Component, computed, signal } from '@angular/core';
import { Ingredient, RecipeModel } from '../models';
import {
  MOCK_RECIPE_CAPRESE,
  MOCK_RECIPE_CARBONARA
} from '../data/mock-recipes';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'
})
export class RecipeList {
  protected readonly recipe = signal<RecipeModel>(MOCK_RECIPE_CARBONARA);
  protected readonly servings = signal<number>(1);

  protected readonly adjustedIngredients = computed<Ingredient[]>(() => {
    const receitaAtiva = this.recipe();
    const porcoes = this.servings();

    return receitaAtiva.ingredients.map((ingrediente) => ({
      ...ingrediente,
      quantity: ingrediente.quantity * porcoes
    }));
  });

  protected mostrarReceitaCarbonara(): void {
    this.recipe.set(MOCK_RECIPE_CARBONARA);
    this.servings.set(1);
    console.log('Receita ativa: Spaghetti Carbonara');
  }

  protected mostrarReceitaCaprese(): void {
    this.recipe.set(MOCK_RECIPE_CAPRESE);
    this.servings.set(1);
    console.log('Receita ativa: Salada Caprese');
  }

  protected aumentarPorcoes(): void {
    this.servings.update((valorAtual) => valorAtual + 1);
  }

  protected diminuirPorcoes(): void {
    this.servings.update((valorAtual) => Math.max(1, valorAtual - 1));
  }
}
