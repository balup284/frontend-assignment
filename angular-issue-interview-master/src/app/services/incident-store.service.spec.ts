import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { IncidentStoreService } from './incident-store.service';
import { IncidentApiService } from './incident-api.service';
import { IncidentDto } from '../models/incident.model';

describe('IncidentStoreService (Signals + Vitest)', () => {
let service: IncidentStoreService;
let apiMock: { fetchIncidents: ReturnType<typeof vi.fn> };

const mockIncidents: IncidentDto[] = [
{ id: '1', title: 'Server Down', severity: 'critical' } as IncidentDto,
{ id: '2', title: 'Login Issue', severity: 'high' } as IncidentDto,
{ id: '3', title: 'UI Bug', severity: 'low' } as IncidentDto
];

beforeEach(() => {
apiMock = {
fetchIncidents: vi.fn()
};

TestBed.configureTestingModule({
providers: [
IncidentStoreService,
{ provide: IncidentApiService, useValue: apiMock }
]
});

service = TestBed.inject(IncidentStoreService);
});

it('should load incidents successfully', () => {
apiMock.fetchIncidents.mockReturnValue(of(mockIncidents));

service.loadIncidents();

expect(service.loading()).toBe(false);
expect(service.error()).toBe(null);
expect(service.incidents()).toEqual(mockIncidents);
});

it('should set error when API fails', () => {
apiMock.fetchIncidents.mockReturnValue(
throwError(() => new Error('API failed'))
);

service.loadIncidents();

expect(service.loading()).toBe(false);
expect(service.error()).toBe('API failed');
});

it('should filter incidents by severity', () => {
apiMock.fetchIncidents.mockReturnValue(of(mockIncidents));
service.loadIncidents();

service.setSeverityFilter('critical');

const filtered = service.filteredIncidents();
expect(filtered.length).toBe(1);
expect(filtered[0].severity).toBe('critical');
});


it('should filter incidents by search text', () => {
apiMock.fetchIncidents.mockReturnValue(of(mockIncidents));
service.loadIncidents();

service.setSearchText('login');

const filtered = service.filteredIncidents();
expect(filtered.length).toBe(1);
expect(filtered[0].title).toContain('Login');
});

it('should update selected incident id', () => {
service.selectIncident('2');
expect(service.selectedId()).toBe('2');

service.selectIncident(null);
expect(service.selectedId()).toBe(null);
});
});