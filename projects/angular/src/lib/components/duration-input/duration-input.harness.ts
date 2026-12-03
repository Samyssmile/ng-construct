/** Semantic test driver for duration input, following the library's DOM harness convention. */
export class AfDurationInputHarness {
  private readonly host: HTMLElement;

  constructor(container: HTMLElement) {
    const host = container.querySelector<HTMLElement>('af-duration-input');
    if (!host) throw new Error('AfDurationInputHarness: af-duration-input not found.');
    this.host = host;
  }

  getInput(): HTMLInputElement {
    const input = this.host.querySelector('input');
    if (!input) throw new Error('AfDurationInputHarness: input not found.');
    return input;
  }

  enterDuration(text: string): void {
    const input = this.getInput();
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  blur(): void {
    this.getInput().dispatchEvent(new Event('blur', { bubbles: true }));
  }

  getInterpretation(): string | null {
    return this.host.querySelector('.ct-field__hint')?.textContent?.trim() ?? null;
  }

  getError(): string | null {
    return this.host.querySelector('.ct-field__error')?.textContent?.trim() ?? null;
  }
}
