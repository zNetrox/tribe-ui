import type { Meta, StoryObj } from '@storybook/angular-vite';
import { TextField } from './text-field';

type TextFieldStoryArgs = TextField & {
  placeholder: string;
  required: boolean;
  disabled: boolean;
};

const meta: Meta<TextFieldStoryArgs> = {
  title: 'UI/TextField',
  component: TextField,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Adresse mail',
    placeholder: 'john.doe@mail.com',
    required: false,
    disabled: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="background: var(--cream); padding: 1.5rem;">
        <app-text-field [label]="label">
          <input type="email" [placeholder]="placeholder" [required]="required" [disabled]="disabled" />
        </app-text-field>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<TextFieldStoryArgs>;

export const Default: Story = {};

export const Required: Story = {
  args: {
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Multiline: Story = {
  args: {
    label: 'Message',
    placeholder: 'Votre message ici...',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="background: var(--cream); padding: 1.5rem;">
        <app-text-field [label]="label">
          <textarea rows="1" [placeholder]="placeholder" [required]="required" [disabled]="disabled"></textarea>
        </app-text-field>
      </div>
    `,
  }),
};
