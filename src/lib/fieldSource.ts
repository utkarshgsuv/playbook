import type { Field } from '../types/playbook';

export function auto<T>(value: T): Field<T> {
  return { value, source: 'auto' };
}

export function manual<T>(value: T): Field<T> {
  return { value, source: 'manual' };
}
