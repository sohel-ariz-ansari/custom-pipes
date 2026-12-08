import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { DiscountComponent } from './app/components/discount-component/discount-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DiscountComponent],
  template: `
    <app-discount-component>Hello from {{ name }}!</app-discount-component>`,
})
export class App {
  name = 'Angular';
  counter = signal(0);
}

bootstrapApplication(App);
