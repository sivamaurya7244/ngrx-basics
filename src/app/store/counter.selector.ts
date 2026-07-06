import { Selector } from '@ngrx/store';

export interface AppState {
  counter: number;
}

export const selectCounter: Selector<AppState, number> = (state: AppState) => state.counter;
