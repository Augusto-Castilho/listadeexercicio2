import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Ex1 } from './app/ex1/ex1';
import { Ex2 } from './app/ex2/ex2';
@Component({
  selector: 'app-root',
  imports: [Ex1, Ex2],
  template: `
    <app-ex1></app-ex1>
    <app-ex2></app-ex2>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
