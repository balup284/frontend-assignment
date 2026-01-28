import { Component, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncidentStoreService } from '../../services/incident-store.service';
import { FiltersComponent } from '../filters/filters.component';
import { IncidentListComponent } from '../incident-list/incident-list.component';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FiltersComponent, IncidentListComponent],
  template: `
    <div class="dashboard-layout">
      <div class="sidebar">
        <h2>Filters</h2>
        <app-filters />
      </div>
      <div class="content">
        @if (store.loading()) {
          <div>Loading incidents…</div>
        }
        @if (store.error()) {
          <div>Error: {{ store.error() }}</div>
        }
        <app-incident-list />
      </div>
    </div>
  `,
  styles: [`
    .dashboard-layout {
      display: flex;
      gap: 2rem;
      padding: 2rem;
      
    }

    .sidebar {
      width: 250px;
      flex-shrink: 0;
      
    
    }

    .content {
      flex: 1;
      margin-left: 0;    
    
    }
  `]
})
export class DashboardComponent implements OnInit {
  constructor(public store: IncidentStoreService) {
    
  }

  ngOnInit(): void {
    console.log('999')
    this.store.loadIncidents(); 
  }
}
