import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BadgeTone } from './data-table-column';

export interface DataTableCellContent {
  readonly value: string;
  readonly tone: BadgeTone | null;
  readonly subtitle: string | null;
  readonly note: string | null;
}

// Contenu d'une cellule, partagé par l'en-tête de ligne (<th>) et les cellules (<td>).
// Interne au tableau : non exporté par la bibliothèque.
@Component({
  selector: 'th[appDataTableCell], td[appDataTableCell]',
  templateUrl: './data-table-cell.html',
  styleUrl: './data-table-cell.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTableCell {
  readonly content = input.required<DataTableCellContent>({ alias: 'appDataTableCell' });
}
