import { Component } from '@angular/core';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-discount-component',
  imports: [DiscountPipe, CurrencyPipe],
  templateUrl: './discount-component.html',
  styleUrl: './discount-component.css',
})
export class DiscountComponent {}
