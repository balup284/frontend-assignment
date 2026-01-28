export type Severity = 'critical' | 'high' | 'medium' | 'low';

export interface IncidentDto {
  id: string;
  title: string;
  severity: Severity | null;
  timestamp: string | null;
  description?: string | null;
}
