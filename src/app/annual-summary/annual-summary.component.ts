import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-annual-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './annual-summary.component.html',
  styleUrls: ['./annual-summary.component.css']
})

export class AnnualSummaryComponent {
  Revenue = 10000;
  Expenses = 20000;
  Advertisements = 30000;
  customers = 40000;
  sales = 50000;
}
