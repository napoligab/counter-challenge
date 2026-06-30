import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

import { Up } from './up';
import { Counter } from '../../core/counter';

describe('Up', () => {
  let spectator: Spectator<Up>;
  const createComponent = createComponentFactory(Up);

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

  it('should increment the shared counter when the button is clicked', () => {
    spectator.click('button');
    expect(spectator.inject(Counter).count()).toBe(1);
  });
});
