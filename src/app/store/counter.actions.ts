import { createAction } from '@ngrx/store';

//first featureName(counter Component) and second actionName(Increment)
export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');
