import { Injectable, signal, computed } from '@angular/core';
import { IncidentDto } from '../models/incident.model';
import { IncidentApiService } from './incident-api.service';

type SeverityFilter = '' | 'critical' | 'high' | 'medium' | 'low' | 'warning';

@Injectable({
  providedIn: 'root'
})
export class IncidentStoreService {
  
  private _incidents = signal<IncidentDto[] >([]);
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);
  
  severityFilter = signal<SeverityFilter>('');
  searchText = signal<string>('');
  selectedId = signal<string | null>(null);

  incidents = this._incidents.asReadonly();
  loading = this._loading.asReadonly();
  error = this._error.asReadonly();

  filteredIncidents = computed(() => {
    
    const incidents = this._incidents() 
    const severity = this.severityFilter();
    const search = this.searchText();

     if (!incidents) return [];

  const val = incidents
    .map((i: any) => ({
      ...i,
      severity: i.severity ?? 'warning'  
    }))
    .filter((i: any) => {
      if (severity && i.severity.toLowerCase() !== severity) {
        return false;
      }
      if (search && !i.title.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      return true;
    });

  return val.sort((a, b) => Number(a.id) - Number(b.id));
  });
  
  constructor(private apiService: IncidentApiService) {}

  loadIncidents(): void {
    this._loading.set(true);
    this._error.set(null);

    this.apiService.fetchIncidents().subscribe({
      next: (data) => {
        this._incidents.set([...data]);
        this._loading.set(false);
      },
      error: (err) => {
        this._error.set(err?.message ?? 'Unknown error');
          this._loading.set(false);
      }
    });
  }

  setSeverityFilter(value: SeverityFilter): void {
    this.severityFilter.set(value ?? '');
  }

  setSearchText(value: string): void {
    this.searchText.set(value.trim());
  }

  selectIncident(id: string | null): void {
    this.selectedId.set(id);
  }
  
}
