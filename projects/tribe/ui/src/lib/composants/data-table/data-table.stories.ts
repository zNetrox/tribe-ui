import type { Meta, StoryObj } from '@storybook/angular-vite';
import { DataTable } from './data-table';
import { DataTableAction } from './data-table-action';
import { DataTableColumn } from './data-table-column';

interface Row {
  readonly id: string;
}

interface Game extends Row {
  readonly name: string;
  readonly publisher: string;
  readonly age: number | null;
  readonly available: boolean;
}

interface MembershipRequest extends Row {
  readonly name: string;
  readonly nickname: string;
  readonly message: string | null;
  readonly date: string;
}

const GAME_COLUMNS: readonly DataTableColumn<Game>[] = [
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

const CRUD_ACTIONS: readonly DataTableAction[] = [
  { id: 'edit', label: 'Modifier', variant: 'secondary', icon: 'arrow' },
  { id: 'remove', label: 'Supprimer', variant: 'danger', icon: 'trash' },
];

const meta: Meta<DataTable<Row>> = {
  title: 'UI/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  argTypes: {
    caption: { control: 'text' },
    emptyMessage: { control: 'text' },
    rowAction: { action: 'rowAction' },
  },
  args: {
    columns: GAME_COLUMNS as readonly DataTableColumn<Row>[],
    rows: GAMES,
    actions: CRUD_ACTIONS,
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
          [actions]="actions"
          [caption]="caption"
          [emptyMessage]="emptyMessage"
          (rowAction)="rowAction($event)"
        />
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<DataTable<Row>>;

export const Default: Story = {};

export const WithoutActions: Story = {
  args: {
    actions: [],
  },
};

const REQUEST_COLUMNS: readonly DataTableColumn<MembershipRequest>[] = [
  {
    label: 'Demandeur',
    value: (request) => request.name,
    subtitle: (request) => `@${request.nickname}`,
    note: (request) => (request.message === null ? null : `« ${request.message} »`),
  },
  { label: 'Date de la demande', value: (request) => request.date },
];

const REQUESTS: readonly MembershipRequest[] = [
  {
    id: '1',
    name: 'Camille Martin',
    nickname: 'camille_m',
    message: 'Je joue surtout à des jeux de stratégie, j’aimerais rejoindre vos soirées.',
    date: '20/11/2026',
  },
  { id: '2', name: 'Lucas Bernard', nickname: 'lucas_b', message: null, date: '21/11/2026' },
];

export const MultilineCells: Story = {
  args: {
    columns: REQUEST_COLUMNS as readonly DataTableColumn<Row>[],
    rows: REQUESTS,
    actions: [
      { id: 'reject', label: 'Refuser', variant: 'danger' },
      { id: 'accept', label: 'Accepter', variant: 'secondary' },
    ],
    caption: '2 demandes en attente',
  },
};

export const Empty: Story = {
  args: {
    rows: [],
    caption: '0 jeu dans le catalogue',
    emptyMessage: 'Aucun jeu dans le catalogue pour le moment.',
  },
};
