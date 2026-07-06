import { Component, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { decrement, increment, reset } from './store/counter.actions';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { counterFeature } from './store/counter.feature';
//import { AppState, selectCounter } from './store/counter.selector';//for now we,re not using selector

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('IIS deployed');

  counter$: Observable<number>;

  // constructor(private store: Store<AppState>) {
  //   this.counter$ = this.store.select(selectCounter);
  // }
  constructor(private store: Store) {
    this.counter$ = this.store.select(counterFeature.selectCounterState); //counter comming from createFeature name:counter
  }

  increment() {
    this.store.dispatch(increment());
  }

  decrement() {
    this.store.dispatch(decrement());
  }

  reset() {
    this.store.dispatch(reset());
  }
}
