🚀 Features Implemented

✅ 1. Data Loading Fix
	•	Centralized state handled using an Angular Signals-based Store Service
	•	Proper loading and error states implemented
	•	API data fetched once and stored reactively

✅ 2. Data Normalisation

API responses may contain inconsistent fields.
Normalization ensures:
	•	Missing severity defaults to "warning"
	•	Safe handling of null/undefined fields
	•	Consistent data shape before rendering
✅ 3. Working Filters

Users can filter incidents by:
	•	Severity (Critical, High, Medium, Low, Warning)
	•	Search text (case-insensitive title match)

Filtering is fully reactive using Angular computed() signals.

⸻

✅ 4. Performance Optimization
	•	ChangeDetectionStrategy.OnPush used for efficient rendering
	•	Angular Signals automatically trigger UI updates
	•	@for (...; track incident.id) prevents unnecessary DOM re-renders

⸻

✅ 5. Incident Details Panel (Dialog)

Clicking an incident opens a modal details panel.

Features:
	•	Opens with selected incident data
	•	Close via:
	•	Close button
	•	ESC key
	•	Focus automatically moves to dialog for accessibility
✅ 6. Accessibility (A11y)

Keyboard and screen-reader support included:
Users can:
	•	Navigate incidents using Tab
	•	Open using Enter / Space
	•	Close dialog using ESC

⸻

✅ 7. State Management with Signals

The IncidentStoreService is the single source of truth.

Signals Used:
	•	incidents
	•	severityFilter
	•	searchText
	•	selectedId
🧪 Testing

Unit tests cover:
Run tests:
npm run test
Run with coverage:
npm run test -- --coverage


  🏗 Tech Stack
	•	Angular 21
	•	Standalone Components
	•	Angular Signals
	•	OnPush Change Detection
	•	TypeScript
	•	Vitest / Angular Testing Utilities
