export interface DataTableAction {
  // Renvoyé dans l'événement rowAction pour savoir quel bouton a été cliqué, ex. 'edit'.
  readonly id: string;
  readonly label: string;
  // secondary : bouton plein ; danger : contour rouge (suppression, refus…).
  readonly variant: 'secondary' | 'danger';
  readonly icon?: 'arrow' | 'trash';
}

export interface DataTableActionEvent<T> {
  readonly action: string;
  readonly row: T;
}
