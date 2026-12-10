import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TextField } from './text-field';

@Component({
  imports: [ReactiveFormsModule, TextField],
  template: `
    <app-text-field label="Adresse mail">
      <input type="email" [formControl]="email" />
    </app-text-field>
    <app-text-field label="Message">
      <textarea></textarea>
    </app-text-field>
  `,
})
class Host {
  readonly email = new FormControl('john.doe@mail.com', { nonNullable: true });
}

describe('TextField', () => {
  let fixture: ComponentFixture<Host>;
  let page: HTMLElement;

  const labelOf = (field: HTMLInputElement | HTMLTextAreaElement | null) =>
    field?.labels?.[0]?.textContent?.trim();

  beforeEach(async () => {
    fixture = TestBed.createComponent(Host);
    page = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('associe le libellé au champ, sans id', () => {
    expect(labelOf(page.querySelector('input'))).toBe('Adresse mail');
    expect(labelOf(page.querySelector('textarea'))).toBe('Message');
  });

  it('laisse le champ relié au formulaire de la page', () => {
    const input = page.querySelector('input')!;
    expect(input.value).toBe('john.doe@mail.com');

    input.value = 'jane.doe@mail.com';
    input.dispatchEvent(new Event('input'));

    expect(fixture.componentInstance.email.value).toBe('jane.doe@mail.com');
  });
});
