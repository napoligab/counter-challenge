import { createServiceFactory, SpectatorService } from '@ngneat/spectator/jest';

import { Counter } from './counter';

describe('Counter', () => {
  let spectator: SpectatorService<Counter>;
  let service: Counter;
  const createService = createServiceFactory(Counter);

  beforeEach(() => {
    localStorage.clear();
    spectator = createService();
    service = spectator.service;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start at 0', () => {
    expect(service.count()).toBe(0);
  });

  it('should increment by 1', () => {
    service.increment();
    expect(service.count()).toBe(1);
  });

  it('should decrement by 1, including below zero', () => {
    service.decrement();
    expect(service.count()).toBe(-1);
  });

  it('should track a running total across mixed actions', () => {
    service.increment();
    service.increment();
    service.decrement();
    expect(service.count()).toBe(1);
  });

  it('should start with a step of 1', () => {
    expect(service.currentStep()).toBe(1);
  });

  it('should double the step after every 30 actions', () => {
    for (let i = 0; i < 30; i++) {
      service.increment();
    }
    expect(service.actionCount()).toBe(30);
    expect(service.currentStep()).toBe(2);
  });

  it('should count up and down actions together toward the 30', () => {
    for (let i = 0; i < 15; i++) {
      service.increment();
    }
    for (let i = 0; i < 15; i++) {
      service.decrement();
    }
    expect(service.currentStep()).toBe(2);
  });

  it('should apply the new step to actions after the doubling', () => {
    for (let i = 0; i < 30; i++) {
      service.increment();
    }
    expect(service.count()).toBe(30);
    service.increment();
    expect(service.count()).toBe(32);
  });

  it('should double again after 60 actions', () => {
    for (let i = 0; i < 60; i++) {
      service.increment();
    }
    expect(service.currentStep()).toBe(4);
  });

  it('should persist the full state after an action', () => {
    service.increment();
    const storedJson = localStorage.getItem('counter-state');
    expect(storedJson).not.toBeNull();
    expect(JSON.parse(storedJson as string)).toEqual({ value: 1, step: 1, actions: 1 });
  });

  it('should restore persisted state on construction', () => {
    localStorage.setItem('counter-state', JSON.stringify({ value: 7, step: 4, actions: 35 }));
    const restored = new Counter();
    expect(restored.count()).toBe(7);
    expect(restored.currentStep()).toBe(4);
    expect(restored.actionCount()).toBe(35);
  });

  it('should ignore corrupt persisted state', () => {
    localStorage.setItem('counter-state', 'not json');
    const restored = new Counter();
    expect(restored.count()).toBe(0);
    expect(restored.currentStep()).toBe(1);
  });
});
