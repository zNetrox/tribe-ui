import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataTable } from './data-table';
import { DataTableAction, DataTableActionEvent } from './data-table-action';
import { DataTableColumn } from './data-table-column';

interface Game {
  readonly id: string;
  readonly name: string;
  readonly age: number | null;
  readonly available: boolean;
}

const UNO: Game = { id: '1', name: 'Uno', age: 7, available: true };
const CLUEDO: Game = { id: '2', name: 'Cluedo', age: 8, available: false };
const DIXIT: Game = { id: '3', name: 'Dixit', age: null, available: true };

const ACTIONS: readonly DataTableAction[] = [
  { id: 'edit', label: 'Modifier', variant: 'secondary', icon: 'arrow' },
  { id: 'remove', label: 'Supprimer', variant: 'danger', icon: 'trash' },
];

@Component({
  imports: [DataTable],
  template: `
    <app-data-table
      caption="3 jeux"
      emptyMessage="Aucun jeu."
      [columns]="columns()"
      [rows]="rows()"
      [actions]="actions()"
      (rowAction)="events.push($event)"
    />
  `,
})
class Host {
  readonly columns = signal<readonly DataTableColumn<Game>[]>([
    { label: 'Nom', value: (game) => game.name },
    {
      label: 'Âge',
      value: (game) => (game.age === null ? null : `${game.age}+`),
      sortBy: (game) => game.age,
    },
    {
      label: 'Disponibilité',
      value: (game) => (game.available ? 'Disponible' : 'Emprunté'),
      tone: (game) => (game.available ? 'success' : 'danger'),
    },
  ]);
  readonly rows = signal<readonly Game[]>([UNO, DIXIT, CLUEDO]);
  readonly actions = signal<readonly DataTableAction[]>(ACTIONS);
  readonly events: DataTableActionEvent<Game>[] = [];
}

describe('DataTable', () => {
  let fixture: ComponentFixture<Host>;
  let page: HTMLElement;

  const texts = (selector: string): (string | undefined)[] =>
    Array.from(page.querySelectorAll(selector), (element) =>
      element.textContent?.trim().replace(/\s+/g, ' '),
    );

  const click = async (name: string): Promise<void> => {
    const button = Array.from(page.querySelectorAll('button')).find(
      (candidate) => candidate.textContent?.trim() === name,
    );
    if (button === undefined) {
      throw new Error(`Bouton introuvable : ${name}`);
    }
    button.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(Host);
    page = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('affiche les colonnes, les lignes dans l’ordre reçu et la légende', () => {
    expect(texts('thead th')).toEqual(['Nom', 'Âge', 'Disponibilité', 'Actions']);
    expect(texts('tbody th')).toEqual(['Uno', 'Dixit', 'Cluedo']);
    expect(texts('caption')).toEqual(['3 jeux']);
  });

  it('remplace une valeur absente par un tiret', () => {
    expect(texts('tbody td:nth-child(2)')).toEqual(['7+', '—', '8+']);
  });

  it('affiche une pastille de couleur dans les colonnes qui en demandent une', () => {
    const badges = Array.from(page.querySelectorAll('.badge'), (badge) => [
      badge.textContent,
      badge.getAttribute('data-tone'),
    ]);

    expect(badges).toEqual([
      ['Disponible', 'success'],
      ['Disponible', 'success'],
      ['Emprunté', 'danger'],
    ]);
  });

  it('affiche un complément et une note sous la valeur', async () => {
    fixture.componentInstance.columns.update(([name, ...others]) => [
      {
        ...name,
        subtitle: (game) => `#${game.id}`,
        note: (game) => (game.available ? null : 'À réparer'),
      },
      ...others,
    ]);
    await fixture.whenStable();

    const cluedo = page.querySelectorAll('tbody th')[2];
    expect(cluedo.querySelector('.subtitle')?.textContent).toBe('#2');
    expect(cluedo.querySelector('.note')?.textContent).toBe('À réparer');
    expect(page.querySelectorAll('.note')).toHaveLength(1);
  });

  it('trie dans un sens puis dans l’autre, et l’annonce aux lecteurs d’écran', async () => {
    const ageHeader = page.querySelectorAll('thead th')[1];
    expect(ageHeader.hasAttribute('aria-sort')).toBe(false);

    await click('Âge');
    expect(texts('tbody th')).toEqual(['Uno', 'Cluedo', 'Dixit']);
    expect(ageHeader.getAttribute('aria-sort')).toBe('ascending');

    await click('Âge');
    expect(texts('tbody th')).toEqual(['Cluedo', 'Uno', 'Dixit']);
    expect(ageHeader.getAttribute('aria-sort')).toBe('descending');
  });

  it('ne propose le tri que sur les colonnes triables', () => {
    expect(texts('thead button')).toEqual(['Âge']);
  });

  it('nomme chaque bouton avec la ligne concernée', () => {
    expect(texts('tbody button')).toEqual([
      'Modifier Uno',
      'Supprimer Uno',
      'Modifier Dixit',
      'Supprimer Dixit',
      'Modifier Cluedo',
      'Supprimer Cluedo',
    ]);
  });

  it('signale le bouton cliqué et sa ligne, même après un tri', async () => {
    await click('Âge');
    await click('Modifier Cluedo');
    await click('Supprimer Dixit');

    expect(fixture.componentInstance.events).toEqual([
      { action: 'edit', row: CLUEDO },
      { action: 'remove', row: DIXIT },
    ]);
  });

  it('n’affiche pas de colonne d’actions quand il n’y a aucun bouton', async () => {
    fixture.componentInstance.actions.set([]);
    await fixture.whenStable();

    expect(texts('thead th')).toEqual(['Nom', 'Âge', 'Disponibilité']);
    expect(page.querySelectorAll('tbody button')).toHaveLength(0);
  });

  it('affiche un message sur toute la largeur quand il n’y a aucune ligne', async () => {
    fixture.componentInstance.rows.set([]);
    await fixture.whenStable();
    const empty = (): HTMLTableCellElement | null => page.querySelector('tbody td');

    expect(empty()?.textContent).toBe('Aucun jeu.');
    expect(empty()?.colSpan).toBe(4);

    fixture.componentInstance.actions.set([]);
    await fixture.whenStable();
    expect(empty()?.colSpan).toBe(3);
  });
});
