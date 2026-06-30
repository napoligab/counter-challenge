import { FormControl } from '@angular/forms';
import { over18 } from './over-18.validator';

function yearsAgo(years: number): string {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date.toISOString().slice(0, 10);
}

describe('over18 validator', () => {
  it('passes for someone clearly over 18', () => {
    expect(over18(new FormControl(yearsAgo(25)))).toBeNull();
  });

  it('fails for someone under 18', () => {
    expect(over18(new FormControl(yearsAgo(10)))).toEqual({ under18: true });
  });

  it('passes on the 18th birthday', () => {
    expect(over18(new FormControl(yearsAgo(18)))).toBeNull();
  });

  it('returns null for an empty value (required handles that)', () => {
    expect(over18(new FormControl(''))).toBeNull();
  });
});
