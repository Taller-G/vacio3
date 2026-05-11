export class CounterComponent {
  private displayEl: HTMLElement;
  private incrementBtn: HTMLButtonElement;
  private decrementBtn: HTMLButtonElement;

  constructor(private readonly hostEl: HTMLElement) {
    const display = this.hostEl.querySelector<HTMLElement>('#counter-value');
    const incrementBtn = this.hostEl.querySelector<HTMLButtonElement>('#btn-increment');
    const decrementBtn = this.hostEl.querySelector<HTMLButtonElement>('#btn-decrement');

    if (!display || !incrementBtn || !decrementBtn) {
      throw new Error('CounterComponent: required DOM elements not found in host.');
    }

    this.displayEl = display;
    this.incrementBtn = incrementBtn;
    this.decrementBtn = decrementBtn;

    this.bindEvents();
  }

  private get currentValue(): number {
    return parseInt(this.displayEl.textContent?.trim() ?? '0', 10);
  }

  private render(value: number): void {
    this.displayEl.textContent = String(value);
  }

  private bindEvents(): void {
    this.incrementBtn.addEventListener('click', () => {
      this.render(this.currentValue + 1);
    });

    this.decrementBtn.addEventListener('click', () => {
      this.render(this.currentValue - 1);
    });
  }
}
