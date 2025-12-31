import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './customers-list.component.html',
  styleUrls: ['./customers-list.component.css']
})

export class CustomersListComponent {
 customers = [
  'דוד',
  'מרים',
  'שלמה',
  'רות',
  'יעל',
  'משה',
  'שרה',
  'אורי',
  'חנה',
  'יצחק'
 ];
}
