import { Routes } from '@angular/router';
import { RecipeList } from './features/recipes/recipe-list/recipe-list';
import { RecipeDetailComponent } from './recipe-detail/recipe-detail';
import { AddRecipe } from './features/recipes/add-recipe/add-recipe';

export const routes: Routes = [
  { path: '', redirectTo: 'recipes', pathMatch: 'full' },
  { path: 'recipes', component: RecipeList },
  // Rota para cadastrar receita. Deve vir ANTES da rota dinâmica :id para evitar conflitos!
  { path: 'recipes/new', component: AddRecipe },
  { path: 'recipes/:id', component: RecipeDetailComponent }
];
