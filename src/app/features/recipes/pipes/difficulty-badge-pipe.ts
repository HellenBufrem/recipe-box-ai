import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'difficultyBadge',
})
export class DifficultyBadgePipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(value: string | undefined): SafeHtml {
    const difficulty = (value || '').toLowerCase().trim();
    let badgeHtml = '';

    switch (difficulty) {
      case 'facil':
        badgeHtml = `<span class="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">Fácil</span>`;
        break;
      case 'medio':
        badgeHtml = `<span class="px-2.5 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-200">Médio</span>`;
        break;
      case 'dificil':
        badgeHtml = `<span class="px-2.5 py-1 text-xs font-bold rounded-full bg-rose-100 text-rose-800 border border-rose-200">Difícil</span>`;
        break;
      default:
        badgeHtml = `<span class="px-2.5 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-800 border border-slate-200">Não Informado</span>`;
    }

    return this.sanitizer.bypassSecurityTrustHtml(badgeHtml);
  }
}
