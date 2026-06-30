import { createHostFactory, SpectatorHost } from '@ngneat/spectator/jest';

import { Page } from './page';

describe('Page', () => {
  let spectator: SpectatorHost<Page>;
  const createHost = createHostFactory(Page);

  it('renders the heading from its input', () => {
    spectator = createHost(`<app-page heading="Hello"><p class="body">Projected</p></app-page>`);
    expect(spectator.query('h1')?.textContent?.trim()).toBe('Hello');
  });

  it('projects its body content', () => {
    spectator = createHost(`<app-page heading="Hello"><p class="body">Projected</p></app-page>`);
    expect(spectator.query('.body')?.textContent?.trim()).toBe('Projected');
  });
});
