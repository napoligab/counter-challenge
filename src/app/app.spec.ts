import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { Counter } from './core/counter';

describe('App', () => {
  let spectator: Spectator<App>;
  let counter: Counter;
  const createComponent = createComponentFactory({
    component: App,
    providers: [provideRouter(routes)],
  });

  beforeEach(() => {
    localStorage.clear();
    spectator = createComponent();
    counter = spectator.inject(Counter);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the app', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should render the persistent counter', () => {
    expect(spectator.query('.counter')?.textContent).toContain('Counter');
  });

  it('should render navigation to all three pages', () => {
    const links = spectator.queryAll('.app-nav a').map((a) => a.textContent?.trim());
    expect(links).toEqual(['Up', 'Down', 'Reset']);
  });

  it('should have no background colour between the thresholds', () => {
    expect(spectator.component.background()).toBe('');
  });

  it('should turn red once the counter reaches 10', () => {
    for (let i = 0; i < 10; i++) {
      counter.increment();
    }
    expect(spectator.component.background()).toBe('#e74c3c');
  });

  it('should turn green once the counter reaches -10', () => {
    for (let i = 0; i < 10; i++) {
      counter.decrement();
    }
    expect(spectator.component.background()).toBe('#27ae60');
  });
});
