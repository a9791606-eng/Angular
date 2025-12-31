import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [],
  // imports: [CommonModule], 
  templateUrl: './my-component.component.html',
  styleUrl: './my-component.component.css'
})
export class MyComponentComponent {
  title = 'כניסה להתקנת תוכנות לימודיות על המחשב';
  isDisabled = true;

   btnClick() {
    this.isDisabled = !this.isDisabled;
  }
}
