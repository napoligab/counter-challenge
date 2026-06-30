import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const over18: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const dateString = control.value as string;
  if (!dateString) {
    return null;
  }

  const birthDate = new Date(dateString);
  const today = new Date();
  const eighteenthBirthday = new Date(
    birthDate.getFullYear() + 18,
    birthDate.getMonth(),
    birthDate.getDate(),
  );

  return eighteenthBirthday <= today ? null : { under18: true };
};
