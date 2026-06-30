import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { Down } from './down';
import { Counter } from '../../core/counter';

describe('Down', () => {
  let spectator: Spectator<Down>;
  const createComponent = createComponentFactory(Down);

  beforeEach(() => {
    localStorage.clear();
    spectator = createComponent();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should decrement the shared counter when the button is clicked', () => {
    spectator.click('button');
    expect(spectator.inject(Counter).count()).toBe(-1);
  });
});
