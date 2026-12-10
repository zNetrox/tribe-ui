import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { ArrowOutwardIcon } from '../../icons/arrow-outward-icon/arrow-outward-icon';
import { TrashIcon } from '../../icons/trash-icon/trash-icon';
import { Button } from '../button/button';
import { DataTableAction, DataTableActionEvent } from './data-table-action';
import { DataTableCell, DataTableCellContent } from './data-table-cell';
import { DataTableColumn } from './data-table-column';
import { SortDirection, sortRows } from './sort-rows';

const BUTTON_VARIANTS: Readonly<Record<DataTableAction['variant'], 'secondary' | 'outline'>> = {
  secondary: 'secondary',
  danger: 'outline',
};

// Tableau de gestion (CRUD), commun à toutes les ressources (jeux, membres…).
// Il ne modifie rien lui-même : la page réagit à l'événement rowAction.
// La première colonne doit nommer la ligne : elle sert d'en-tête de ligne et précise les boutons
// pour les lecteurs d'écran (« Modifier Uno »).
@Component({
  selector: 'app-data-table',
  imports: [Button, ArrowOutwardIcon, TrashIcon, DataTableCell],
  templateUrl: './data-table.html',
  styleUrl: './data-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTable<T extends { readonly id: string }> {
  readonly columns = input.required<readonly DataTableColumn<T>[]>();
  readonly rows = input.required<readonly T[]>();
  // Légende affichée sous le tableau, ex. « 3 jeux dans le catalogue ».
  readonly caption = input.required<string>();
  readonly emptyMessage = input('Aucun élément pour le moment.');
  // Boutons de chaque ligne, dans l'ordre d'affichage. Aucun : pas de colonne d'actions.
  readonly actions = input<readonly DataTableAction[]>([]);

  readonly rowAction = output<DataTableActionEvent<T>>();

  protected readonly buttonVariants = BUTTON_VARIANTS;
  private readonly sort = signal<{ label: string; direction: SortDirection } | null>(null);

  protected readonly headers = computed(() => {
    const sort = this.sort();
    return this.columns().map(({ label, sortBy }) => ({
      label,
      sortable: sortBy !== undefined,
      direction: sort?.label === label ? sort.direction : null,
    }));
  });

  // Ne trie que les lignes reçues : avec une liste paginée, le tri devra être fait par l'API.
  private readonly sortedRows = computed(() => {
    const sort = this.sort();
    const sortBy = this.columns().find(({ label }) => label === sort?.label)?.sortBy;
    return sort && sortBy ? sortRows(this.rows(), sortBy, sort.direction) : this.rows();
  });

  protected readonly body = computed(() => {
    const columns = this.columns();
    return this.sortedRows().map((row) => ({
      row,
      name: columns[0]?.value(row) ?? '',
      cells: columns.map((column) => cellContent(column, row)),
    }));
  });

  protected readonly columnCount = computed(
    () => this.columns().length + (this.actions().length > 0 ? 1 : 0),
  );

  protected toggleSort(label: string): void {
    this.sort.update((sort) => ({
      label,
      direction:
        sort?.label === label && sort.direction === 'ascending' ? 'descending' : 'ascending',
    }));
  }
}

function cellContent<T>(column: DataTableColumn<T>, row: T): DataTableCellContent {
  return {
    value: column.value(row) ?? '—',
    tone: column.tone?.(row) ?? null,
    subtitle: column.subtitle?.(row) ?? null,
    note: column.note?.(row) ?? null,
  };
}
