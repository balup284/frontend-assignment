import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncidentDto, Severity } from '../../models/incident.model';

@Component({
  selector: 'app-incident-item',
  imports: [CommonModule],
  template: `
    <div 
      class="incident-item" 
      (click)="handleClick()"
      role="button">
      <div>
        <span>{{ incident.title }}</span>
      </div>
      <div>
      
        <span [class]="getSeverityClass(incident.severity!)">
          {{ incident.severity?.toUpperCase() }}
        </span>

        <span>{{ formatTimestamp(incident.timestamp! ) }}</span> <br>
        @if (incident.description) {
          <span >{{ incident.description}}</span>
        }
      </div>
    </div>
  `,
  styles: [`
    .incident-item {
      padding: 1rem;
      border: 1px solid #ddd;
      margin-bottom: 0.5rem;
      cursor: pointer;
      list-style: none;
    }

    .incident-item:focus {
      background-color: #f5f5f5;
    }

    .badge {
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: bold;
      margin-right: 0.5rem;
    }

    .badge-critical {
      background-color: #dc3545;
      color: white;
    }

    .badge-high {
      background-color: #fd7e14;
      color: white;
    }

    .badge-medium {
      background-color: #ffc107;
      color: black;
    }

    .badge-low {
      background-color: #28a745;
      color: white;
    }

 
     .badge-warning {
      background-color: #2828a7;
      color: white;
    }
   
  `]
  
})

export class IncidentItemComponent {
  @Input() incident!: IncidentDto;
  @Output() itemClick = new EventEmitter<void>();

  handleClick(): void {
    this.itemClick.emit();
  }

  getSeverityClass(severity: Severity | null): string {
    switch (severity?.toLowerCase()) {
      case 'critical':
        return 'badge badge-critical';
      case 'high':
        return 'badge badge-high';
      case 'medium':
        return 'badge badge-medium';
      case 'low':
        return 'badge badge-low';
     
     default :
        return 'badge badge-warning';
    }
  }

  formatTimestamp(timestamp: string): string {
    return new Date(timestamp).toLocaleString();
  }
}
