import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RecipeService } from '../features/recipes/recipe';
import { Ingredient, RecipeModel } from '../features/recipes/models';

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink],
  template: `
    <div class="max-w-4xl mx-auto">
      <!-- Back navigation link -->
      <a [routerLink]="['/recipes']" class="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors mb-6 cursor-pointer">
        ← Voltar para a lista
      </a>

      @if (recipe(); as activeRecipe) {
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <!-- Left Column: Image -->
          <div class="relative h-64 md:h-full min-h-[300px] bg-slate-100">
            @if (activeRecipe.imgUrl) {
              <img 
                [src]="activeRecipe.imgUrl" 
                [attr.alt]="'Imagem de ' + activeRecipe.name" 
                class="absolute inset-0 w-full h-full object-cover"
              />
            } @else {
              <div class="absolute inset-0 flex items-center justify-center text-4xl text-slate-300">
                🍳
              </div>
            }
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent md:hidden"></div>
            <div class="absolute bottom-4 left-4 text-white md:hidden">
              <h2 class="text-2xl font-bold">{{ activeRecipe.name }}</h2>
            </div>
          </div>

          <!-- Right Column: Details -->
          <div class="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h2 class="hidden md:block text-2xl font-extrabold text-slate-800 mb-2">
                {{ activeRecipe.name }}
              </h2>
              <p class="text-sm text-slate-500 leading-relaxed mb-6">
                {{ activeRecipe.description }}
              </p>

              <!-- Servings Selector -->
              <div class="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6 flex items-center justify-between">
                <div>
                  <h4 class="text-sm font-bold text-slate-700">Porções</h4>
                  <p class="text-xs text-slate-400">Ajuste a quantidade dos ingredientes</p>
                </div>
                <div class="flex items-center gap-3">
                  <button 
                    type="button" 
                    (click)="diminuirPorcoes()"
                    [disabled]="servings() <= 1"
                    class="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 text-slate-600 hover:text-teal-600 font-bold flex items-center justify-center transition-all focus:outline-none cursor-pointer"
                  >
                    -
                  </button>
                  <span class="text-lg font-bold text-slate-800 w-6 text-center">
                    {{ servings() }}
                  </span>
                  <button 
                    type="button" 
                    (click)="aumentarPorcoes()"
                    class="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-teal-600 font-bold flex items-center justify-center transition-all focus:outline-none cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <!-- Ingredients -->
              <div>
                <h3 class="text-base font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                  <span>📝</span> Ingredientes Necessários
                </h3>
                <ul class="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                  @for (ingrediente of adjustedIngredients(); track ingrediente.name) {
                    <li class="px-4 py-3 flex items-center justify-between text-sm text-slate-700 bg-white">
                      <span class="font-medium">{{ ingrediente.name }}</span>
                      <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {{ ingrediente.quantity }} {{ ingrediente.unit }}
                      </span>
                    </li>
                  } @empty {
                    <li class="px-4 py-4 text-center text-xs text-slate-400 bg-slate-50">
                      Nenhum ingrediente cadastrado para esta receita.
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        </div>
      } @else {
        <div class="py-16 text-center bg-white rounded-2xl border border-slate-100 shadow-sm">
          <span class="text-4xl">⚠️</span>
          <h3 class="text-lg font-bold text-slate-700 mt-4">Carregando receita...</h3>
          <p class="text-sm text-slate-400 mt-1">A receita está sendo carregada ou não pôde ser encontrada.</p>
        </div>
      }
    </div>
  `
})
export class RecipeDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly recipeService = inject(RecipeService);

  protected readonly servings = signal<number>(1);
  private readonly recipeId = signal<string | null>(null);

  protected readonly recipe = computed<RecipeModel | null>(() => {
    const id = this.recipeId();
    if (id === null) {
      return null;
    }
    // Compara como string para suportar tanto ids string quanto numéricos do backend
    return this.recipeService.recipes().find((r) => String(r.id) === String(id)) || null;
  });

  protected readonly adjustedIngredients = computed<Ingredient[]>(() => {
    const r = this.recipe();
    if (!r) {
      return [];
    }
    const porcoes = this.servings();
    return r.ingredients.map((ingrediente) => ({
      ...ingrediente,
      quantity: ingrediente.quantity * porcoes
    }));
  });

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.recipeId.set(id);
      this.servings.set(1);
    });
  }

  protected aumentarPorcoes(): void {
    this.servings.update((valorAtual) => valorAtual + 1);
  }

  protected diminuirPorcoes(): void {
    this.servings.update((valorAtual) => Math.max(1, valorAtual - 1));
  }
}