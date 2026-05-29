import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  template: `
    @if (recipe()) {
      <div style="border: 1px solid #ccc; padding: 1rem; margin-top: 1rem; border-radius: 8px;">
        <h2>🍽️ Receita Selecionada: {{ recipe().name }}</h2>
        <p><strong>Descrição:</strong> {{ recipe().description }}</p>
        
        <!-- O botão que aciona o evento -->
        <button (click)="close.emit()" style="margin-top: 10px;">Fechar Receita</button>
      </div>
    } @else {
      <p><em>Nenhuma receita selecionada no momento.</em></p>
    }
  `
})
export class RecipeDetailComponent {
  recipe = input<any>();
  // A mágica do Módulo 10: Criando um evento de saída!
  close = output<void>();
}