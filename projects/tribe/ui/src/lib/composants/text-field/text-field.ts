import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';

// Habille un <input> ou un <textarea> natif, fourni par la page :
// <app-text-field label="Adresse mail"><input type="email" required /></app-text-field>
@Component({
  selector: 'app-text-field',
  styleUrl: './text-field.css',
  templateUrl: './text-field.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Le champ vient de la page : des styles encapsulés ne l'atteindraient pas.
  // Toutes les règles CSS sont donc préfixées par app-text-field.
  encapsulation: ViewEncapsulation.None,
})
export class TextField {
  readonly label = input.required<string>();
}
