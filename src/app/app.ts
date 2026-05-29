import { Component, signal } from '@angular/core';
import { RecipeList } from './features/recipes/recipe-list/recipe-list';
import { RecipeDetailComponent } from './recipe-detail/recipe-detail'; // <- Adicione esta linha

@Component({
  selector: 'app-root',
  imports: [RecipeList, RecipeDetailComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Recipe Box');
}
