import { createHostFactory, SpectatorHost } from '@ngneat/spectator/jest';

import { ActionButton } from './action-button';

describe('ActionButton', () => {
  let spectator: SpectatorHost<ActionButton>;
  const createHost = createHostFactory(ActionButton);

  it('projects its content into a native button', () => {
    spectator = createHost(`<app-action-button>Press me</app-action-button>`);
    expect(spectator.query('button')?.textContent?.trim()).toBe('Press me');
  });

  it('defaults to type button', () => {
    spectator = createHost(`<app-action-button>Press me</app-action-button>`);
    expect(spectator.query<HTMLButtonElement>('button')?.type).toBe('button');
  });

  it('can be a submit button', () => {
    spectator = createHost(`<app-action-button type="submit">Press me</app-action-button>`);
    expect(spectator.query<HTMLButtonElement>('button')?.type).toBe('submit');
  });
});
