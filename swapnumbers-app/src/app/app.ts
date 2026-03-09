import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // application title (unused for swap logic)
  protected readonly title = signal('swapnumbers-app');

  // bound to input fields
  num1 = 0;
  num2 = 0;
  result = '';

  /**
   * Swaps num1 and num2 without using a third variable.
   * Uses arithmetic operations to exchange values.
   */
  swap() {
    // perform swap
    this.num1 = this.num1 + this.num2;
    this.num2 = this.num1 - this.num2;
    this.num1 = this.num1 - this.num2;

    this.result = `After swap: num1 = ${this.num1}, num2 = ${this.num2}`;
  }
}
