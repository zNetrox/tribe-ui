import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { ArrowOutwardIcon } from '../../icons/arrow-outward-icon/arrow-outward-icon';
import { TrashIcon } from '../../icons/trash-icon/trash-icon';
import { Button } from '../button/button';
import { DataTableColumn } from './data-table-column';
import { SortDirection, sortRows } from './sort-rows';

// Tableau de gestion (CRUD), commun à toutes les ressources (jeux, membres…).
// Il ne modifie rien lui-même : la page réagit aux événements edit et remove.
// La première colonne doit nommer la ligne : elle sert d'en-tête de ligne et précise les boutons
// pour les lecteurs d'écran (« Modifier Uno »).
@Component({
  selector: 'app-data-table',
  imports: [Button, ArrowOutwardIcon, TrashIcon],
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

  readonly edit = output<T>();
  readonly remove = output<T>();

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
  protected readonly sortedRows = computed(() => {
    const sort = this.sort();
    const sortBy = this.columns().find(({ label }) => label === sort?.label)?.sortBy;
    return sort && sortBy ? sortRows(this.rows(), sortBy, sort.direction) : this.rows();
  });

  protected toggleSort(label: string): void {
    this.sort.update((sort) => ({
      label,
      direction:
        sort?.label === label && sort.direction === 'ascending' ? 'descending' : 'ascending',
    }));
  }
}
