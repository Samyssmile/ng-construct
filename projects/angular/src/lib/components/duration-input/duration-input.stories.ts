import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AfDurationInputComponent } from './duration-input.component';

const meta: Meta<AfDurationInputComponent> = {
  title: 'Forms/Duration Input',
  component: AfDurationInputComponent,
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
};
export default meta;
type Story = StoryObj<AfDurationInputComponent>;
export const Default: Story = {
  render: () => ({
    props: { minutes: new FormControl(90) },
    template: '<af-duration-input label="Duration" [formControl]="minutes" />',
  }),
};
