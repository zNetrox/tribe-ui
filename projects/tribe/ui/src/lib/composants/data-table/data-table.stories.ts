import type { Meta, StoryObj } from '@storybook/angular-vite';
import { DataTable } from './data-table';
import { DataTableColumn } from './data-table-column';

interface Game {
  readonly id: string;
  readonly name: string;
  readonly publisher: string;
  readonly age: number | null;
  readonly available: boolean;
}

const COLUMNS: readonly DataTableColumn<Game>[] = [
  { label: 'Nom', value: (game) => game.name, sortBy: (game) => game.name },
  { label: 'Éditeur', value: (game) => game.publisher },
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
];

const GAMES: readonly Game[] = [
  { id: '1', name: 'Uno', publisher: 'Mattel', age: 7, available: true },
  { id: '2', name: 'Skyjo', publisher: 'Magilano', age: 8, available: true },
  { id: '3', name: 'Cluedo', publisher: 'Hasbro', age: null, available: false },
];

const meta: Meta<DataTable<Game>> = {
  title: 'UI/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  argTypes: {
    caption: { control: 'text' },
    emptyMessage: { control: 'text' },
    edit: { action: 'edit' },
    remove: { action: 'remove' },
  },
  args: {
    columns: COLUMNS,
    rows: GAMES,
    caption: '3 jeux dans le catalogue',
    emptyMessage: 'Aucun élément pour le moment.',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="background: var(--cream); padding: 1.5rem;">
        <app-data-table
          [columns]="columns"
          [rows]="rows"
          [caption]="caption"
          [emptyMessage]="emptyMessage"
          (edit)="edit($event)"
          (remove)="remove($event)"
        />
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<DataTable<Game>>;

export const Default: Story = {};

export const Empty: Story = {
  args: {
    rows: [],
    caption: '0 jeu dans le catalogue',
    emptyMessage: 'Aucun jeu dans le catalogue pour le moment.',
  },
};
