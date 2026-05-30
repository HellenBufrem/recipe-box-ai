import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RecipeService } from '../recipe';

@Component({
  selector: 'app-add-recipe',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-recipe.html',
  styleUrl: './add-recipe.css'
})
export class AddRecipe {
  private readonly fb = inject(FormBuilder);
  private readonly recipeService = inject(RecipeService);
  private readonly router = inject(Router);

  // Definindo a estrutura do formulário com validações
  protected readonly recipeForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    imgUrl: ['']
  });

  protected async onSubmit(): Promise<void> {
    if (this.recipeForm.valid) {
      const formValue = this.recipeForm.value;
      await this.recipeService.addRecipe({
        name: formValue.name,
        description: formValue.description,
        // Caso não seja fornecida URL, usamos uma imagem padrão bonita do Unsplash
        imgUrl: formValue.imgUrl || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=900&q=80',
        ingredients: []
      });
      // Navega de volta para a lista após adicionar com sucesso
      this.router.navigate(['/recipes']);
    }
  }
}
