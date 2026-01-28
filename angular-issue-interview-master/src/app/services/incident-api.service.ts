import { Injectable } from '@angular/core';
import { Observable, delay, throwError, of } from 'rxjs';
import { IncidentDto, Severity } from '../models/incident.model';

@Injectable({
  providedIn: 'root'
})
export class IncidentApiService {
  private readonly SEVERITIES: Severity[] = ['critical', 'high', 'medium', 'low'];

  private randomSeverity(): Severity {
    return this.SEVERITIES[Math.floor(Math.random() * this.SEVERITIES.length)];
  }

  private generateIncidents(count: number): IncidentDto[] {
    const now = Date.now();
    const incidents: IncidentDto[] = [];

    for (let i = 0; i < count; i++) {
      const offset = Math.floor(Math.random() * 1000 * 60 * 60 * 72);
      const randomValue = Math.random();
      incidents.push({
        id: String(i + 1),
        title: `Incident #${i + 1}`,
        severity: randomValue > 0.95 ? null as any : this.randomSeverity(),
        timestamp: new Date(now - offset).toISOString(),
        description: randomValue > 0.7 ? `Additional context for incident ${i + 1}` : (randomValue > 0.5 ? null : undefined) as any
      });
    }

    incidents.sort(() => Math.random() - 0.5);

    return incidents;
  }

  fetchIncidents(): Observable<IncidentDto[]> {
    if (Math.random() < 0.05) {
      return throwError(() => new Error('Random backend failure')).pipe(delay(200));
    }

    return of(this.generateIncidents(300)).pipe(delay(200));
  }
}
