import { Injectable, signal } from '@angular/core';

const ACTIONS_PER_DOUBLING = 30;
const STORAGE_KEY = 'counter-state';

interface CounterState {
  value: number;
  step: number;
  actions: number;
}

@Injectable({ providedIn: 'root' })
export class Counter {
  private readonly value = signal(0);
  private readonly step = signal(1);
  private readonly actions = signal(0);

  readonly count = this.value.asReadonly();
  readonly currentStep = this.step.asReadonly();
  readonly actionCount = this.actions.asReadonly();

  constructor() {
    this.restore();
  }

  increment(): void {
    this.value.update((current) => current + this.step());
    this.registerAction();
  }

  decrement(): void {
    this.value.update((current) => current - this.step());
    this.registerAction();
  }

  reset(): void {
    this.value.set(0);
    this.step.set(1);
    this.actions.set(0);
    this.persist();
  }

  private registerAction(): void {
    const nextActionCount = this.actions() + 1;
    this.actions.set(nextActionCount);
    if (nextActionCount % ACTIONS_PER_DOUBLING === 0) {
      this.step.update((currentStep) => currentStep * 2);
    }
    this.persist();
  }

  private restore(): void {
    try {
      const storedJson = localStorage.getItem(STORAGE_KEY);
      if (!storedJson) {
        return;
      }
      const state = JSON.parse(storedJson) as CounterState;
      this.value.set(state.value);
      this.step.set(state.step);
      this.actions.set(state.actions);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  private persist(): void {
    const state: CounterState = {
      value: this.value(),
      step: this.step(),
      actions: this.actions(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      return;
    }
  }
}
