import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VolunteerService } from '../../../services/volunteer.service';
import { Volunteer } from '../../../interfaces/volunteer';
import { AddVolunteerModalComponent } from './add-volunteer-modal/add-volunteer-modal';

@Component({
  selector: 'app-volunteers',
  imports: [CommonModule, AddVolunteerModalComponent],
  templateUrl: './volunteers.html',
  styleUrl: './volunteers.scss'
})
export class VolunteersComponent implements OnInit {
  private volunteerService = inject(VolunteerService);

  activeTab: 'pendientes' | 'aprobados' = 'pendientes';
  volunteers: Volunteer[] = [];
  loading = true;
  showAddModal = false;

  ngOnInit() {
    this.loadVolunteers();
  }

  loadVolunteers() {
    this.loading = true;
    this.volunteerService.getVolunteers().subscribe(data => {
      this.volunteers = data;
      this.loading = false;
    });
  }

  get filteredVolunteers() {
    if (this.activeTab === 'pendientes') {
      return this.volunteers.filter(v => v.status === 'pending');
    } else {
      return this.volunteers.filter(v => v.status === 'approved');
    }
  }

  get pendingCount() {
    return this.volunteers.filter(v => v.status === 'pending').length;
  }

  accept(id: number) {
    this.volunteerService.acceptVolunteer(id).subscribe(success => {
      if (success) {
        this.loadVolunteers(); // Refresh list
      }
    });
  }

  reject(id: number) {
    this.volunteerService.rejectVolunteer(id).subscribe(success => {
      if (success) {
        this.loadVolunteers(); // Refresh list
      }
    });
  }

  openAddModal() {
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  onSaveVolunteer(volunteerData: Omit<Volunteer, 'id' | 'status'>) {
    this.volunteerService.addVolunteer(volunteerData).subscribe(success => {
      if (success) {
        this.loadVolunteers();
        this.closeAddModal();
        this.activeTab = 'pendientes'; // Switch to pending to see the new volunteer
      }
    });
  }
}
