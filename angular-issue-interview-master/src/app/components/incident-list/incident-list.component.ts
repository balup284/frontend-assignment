import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, HostListener, QueryList, ViewChild, viewChild, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncidentStoreService } from '../../services/incident-store.service';
import { IncidentItemComponent } from '../incident-item/incident-item.component';

@Component({
  selector: 'app-incident-list',
  imports: [CommonModule, IncidentItemComponent],
  changeDetection:ChangeDetectionStrategy.OnPush,
  template: `
    <div class="incident-list"
    role="listbox"
    aria-label="Incident List"
    #incidentRow >
      @for (incident of store.filteredIncidents(); track incident.id) {
       <app-incident-item      
      class="incident-item"
      role="option"
      tabindex="0"
      [attr.data-id]="incident.id"
      [incident]="incident" 
      (itemClick)="onIncidentClick(incident.id)"
        />
      }
    </div>
    
    @if (selectedIncident()){
      <section 
      class="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      tabindex="-1"
      #dialog
      >
      <button class="close-btn" (click)= "closeDetails()"
           aria-label="Close incident details"> Close </button>
      <h2> {{selectedIncident()?.title}} </h2>
      <p> {{selectedIncident()?.description}} </p>
    </section>
    }
    
  `,
  styles: [`
    .incident-list {
      list-style: none;
      padding: 0;
      margin: 0;
      overflow: auto;
    }

    .modal {
    position: fixed;
    top: 50%;
    left: 50%;
    width: 400px;
    max-width: 90%;
    background: #fff;
    border-radius: 8px;
    padding: 20px;
    transform: translate(-50%, -50%);
    z-index: 1001;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  
    }

    .close-btn {
    position: absolute;
    top: 8px;
    right: 10px;
    border: none;
    background: transparent;
    font-size: 18px;
    cursor: pointer;
    }

  `]
})
export class IncidentListComponent {

  
@ViewChild('dialog') dialogRef?: ElementRef<HTMLElement>;
  constructor(public store: IncidentStoreService) {
    
  }
 
  selectedIncident = computed( ()=>{
    const id = this.store.selectedId();
    return this.store.incidents()?.find(i => i.id === id)?? null;
  })
  onIncidentClick(id: string): void {
    this.store.selectIncident(id);
  }
  closeDetails(){
    this.store.selectIncident(null);
  }
 
  ngAfterViewChecked() {
  if (this.dialogRef) {
    this.dialogRef.nativeElement.focus(); 
  }
}

@HostListener('document:keydown.escape')
handleEscape() {
  if (this.selectedIncident()) {
    this.closeDetails();
  }
}

  @ViewChildren('incidentRow')
rows!: QueryList<ElementRef <HTMLElement>>;


 @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    const el = document.activeElement as HTMLElement;
    const currentIndex: any = el.getAttribute('data-id');
    
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const x: any = (this.rows.toArray()[0].nativeElement as HTMLElement).childNodes;
      x[currentIndex].focus();
    }

    if (event.key === 'ArrowUp' ) {

      if (currentIndex ==1) {
        return
      }
      
      event.preventDefault();
      const x: any = (this.rows.toArray()[0].nativeElement as HTMLElement).childNodes;
      const v = +currentIndex - 2;
        x[v].focus();
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (currentIndex) this.store.selectIncident(currentIndex);
    }
  }



}



