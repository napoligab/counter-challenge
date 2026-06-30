import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Counter } from '../../core/counter';
import { ActionButton } from '../../components/action-button/action-button';
import { Page } from '../../components/page/page';
import { over18 } from '../../helpers/over-18.validator';

type ResetStatus = 'idle' | 'done' | 'too-young' | 'missing';

@Component({
  selector: 'app-reset',
  imports: [ReactiveFormsModule, Page, ActionButton],
  templateUrl: './reset.html',
  styleUrl: './reset.scss',
})
export class Reset {
  private readonly counter = inject(Counter);

  readonly birthdate = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, over18],
  });
  readonly form = new FormGroup({ birthdate: this.birthdate });

  readonly status = signal<ResetStatus>('idle');

  constructor() {
    this.birthdate.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.status.set('idle'));
  }

  submit(): void {
    if (this.form.invalid) {
      this.status.set(this.birthdate.hasError('required') ? 'missing' : 'too-young');
      return;
    }

    this.counter.reset();
    this.status.set('done');
  }
}
