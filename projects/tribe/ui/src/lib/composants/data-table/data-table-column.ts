export type BadgeTone = 'success' | 'warning' | 'danger';

// Valeur comparée lors d'un tri ; null (donnée absente) est toujours classé en dernier.
export type SortValue = string | number | null;

export interface DataTableColumn<T> {
  // Titre de la colonne, unique dans le tableau.
  readonly label: string;
  readonly value: (row: T) => string | null;
  // Présent : la valeur s'affiche dans une pastille de cette couleur.
  readonly tone?: (row: T) => BadgeTone;
  // Présent : la colonne peut être triée.
  readonly sortBy?: (row: T) => SortValue;
  // Lignes facultatives sous la valeur : un complément (ex. @pseudo), puis une note en italique.
  readonly subtitle?: (row: T) => string | null;
  readonly note?: (row: T) => string | null;
}
