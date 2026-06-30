import { Component, inject } from '@angular/core';
import { Counter } from '../../core/counter';
import { ActionButton } from '../../components/action-button/action-button';
import { Page } from '../../components/page/page';

@Component({
  selector: 'app-down',
  imports: [Page, ActionButton],
  templateUrl: './down.html',
  styleUrl: './down.scss',
})
export class Down {
  private readonly counter = inject(Counter);

  decrease(): void {
    this.counter.decrement();
  }
}
