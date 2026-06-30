import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { Reset } from './reset';
import { Counter } from '../../core/counter';

function yearsAgo(years: number): string {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date.toISOString().slice(0, 10);
}

describe('Reset', () => {
  let spectator: Spectator<Reset>;
  let counter: Counter;
  const createComponent = createComponentFactory(Reset);

  beforeEach(() => {
    localStorage.clear();
    spectator = createComponent();
    counter = spectator.inject(Counter);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('resets the counter when the user is over 18', () => {
    counter.increment();
    counter.increment();
    spectator.component.birthdate.setValue(yearsAgo(30));
    spectator.component.submit();
    expect(counter.count()).toBe(0);
    expect(spectator.component.status()).toBe('done');
  });

  it('does not reset when the user is under 18', () => {
    counter.increment();
    spectator.component.birthdate.setValue(yearsAgo(12));
    spectator.component.submit();
    expect(counter.count()).toBe(1);
    expect(spectator.component.status()).toBe('too-young');
  });

  it('asks for a date when the field is empty', () => {
    spectator.component.submit();
    expect(spectator.component.status()).toBe('missing');
  });

  it('clears the message when the user edits the date', () => {
    spectator.component.submit();
    expect(spectator.component.status()).toBe('missing');
    spectator.component.birthdate.setValue(yearsAgo(20));
    expect(spectator.component.status()).toBe('idle');
  });
});
