import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncidentStoreService } from '../../services/incident-store.service';

@Component({
  selector: 'app-filters',
  imports: [CommonModule],
  template: `
    <div class="filters" role="region" aria-label="Incident Filters">
      <div>
        <label for="severitySelect">Severity</label>
        <select id="severitySelect"  (change)="onSeverityChange($event)">
          <option value="">All</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
           <option value="Warning">Warning</option>
        </select>
      </div>
      <div>
         <label for="searchInput">Search</label>
        <input
          id="searchInput"
          type="text"
          placeholder="Search incidents"
          (input)="onSearchChange($event)"
        />
      </div>
    </div>
  `,
  styles: [`
    .filters {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      color: #333;
    }

    div {
      display: flex;
      flex-direction: row;
      gap: 0.25rem;
    }

    select {
      padding: 0.5rem;
      border: 1px solid #ccc;
      border-radius: 4px;
     
    }
    
    input {
      padding: 0.5rem;
      border: none;
      border-radius: 4px;
      background: white;
    }
  `]
})
export class FiltersComponent {
  constructor(private store: IncidentStoreService) {}

  onSeverityChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target?.value?.toLowerCase() as any;
    this.store.setSeverityFilter(value);
    
  }

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.store.setSearchText(value);
  }
}
