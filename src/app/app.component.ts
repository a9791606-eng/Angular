import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AnnualSummaryComponent } from './annual-summary/annual-summary.component';
import { CustomersListComponent } from './customers-list/customers-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AnnualSummaryComponent, CustomersListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit {
  public title = '';
  public userPermissionLevel: string = '';

  ngOnInit(): void {
    this.fetchUserPermissionLevel();
  }

  private fetchUserPermissionLevel(): void {
    this.getUserPermissionLevel().then(permissionLevel => {
      this.userPermissionLevel = permissionLevel; // עדכון הערך אחרי 3 שניות
    });
  }

  public getUserPermissionLevel(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('Admin'); 
      }, 3000);
    });
  }
}
