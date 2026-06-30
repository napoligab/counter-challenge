import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Counter } from './core/counter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  host: {
    '[style.background-color]': 'background()',
  },
})
export class App {
  private readonly counter = inject(Counter);

  readonly count = this.counter.count;
  readonly step = this.counter.currentStep;

  readonly background = computed(() => {
    const currentCount = this.count();
    if (currentCount >= 10) {
      return '#e74c3c';
    }
    if (currentCount <= -10) {
      return '#27ae60';
    }
    return '';
  });
}
