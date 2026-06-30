import { Component, inject } from '@angular/core';
import { Counter } from '../../core/counter';
import { ActionButton } from '../../components/action-button/action-button';
import { Page } from '../../components/page/page';

@Component({
  selector: 'app-up',
  imports: [Page, ActionButton],
  templateUrl: './up.html',
  styleUrl: './up.scss',
})
export class Up {
  private readonly counter = inject(Counter);

  increase(): void {
    this.counter.increment();
  }
}
