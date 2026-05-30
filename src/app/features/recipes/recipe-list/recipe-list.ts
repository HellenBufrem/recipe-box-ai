import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RecipeModel } from '../models';
import { RecipeService } from '../recipe';
import { DifficultyBadgePipe } from '../pipes/difficulty-badge-pipe';

@Component({
  selector: 'app-recipe-list',
  imports: [FormsModule, RouterLink, DifficultyBadgePipe],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'
})
export class RecipeList {
  private readonly recipeService = inject(RecipeService);

  protected readonly searchTerm = signal<string>('');
  protected readonly recipes = this.recipeService.recipes;

  protected readonly filteredRecipes = computed<RecipeModel[]>(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) {
      return this.recipes();
    }
    return this.recipes().filter((r) =>
      r.name.toLowerCase().includes(term) ||
      r.description.toLowerCase().includes(term)
    );
  });
}
