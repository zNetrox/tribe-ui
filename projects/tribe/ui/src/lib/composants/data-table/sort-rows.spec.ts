import { sortRows } from './sort-rows';

describe('sortRows', () => {
  it('trie les textes dans l’ordre alphabétique français', () => {
    const names = ['Uno', 'Échecs', 'dixit', 'Farkle'];

    expect(sortRows(names, (name) => name, 'ascending')).toEqual([
      'dixit',
      'Échecs',
      'Farkle',
      'Uno',
    ]);
  });

  it('trie les nombres par valeur', () => {
    expect(sortRows([10, 7, 100], (age) => age, 'ascending')).toEqual([7, 10, 100]);
    expect(sortRows([10, 7, 100], (age) => age, 'descending')).toEqual([100, 10, 7]);
  });

  it('classe les valeurs absentes en dernier dans les deux sens', () => {
    expect(sortRows([null, 8, 3], (age) => age, 'ascending')).toEqual([3, 8, null]);
    expect(sortRows([null, 8, 3], (age) => age, 'descending')).toEqual([8, 3, null]);
  });

  it('ne modifie pas la liste reçue', () => {
    const ages = [10, 7];
    sortRows(ages, (age) => age, 'ascending');

    expect(ages).toEqual([10, 7]);
  });
});
