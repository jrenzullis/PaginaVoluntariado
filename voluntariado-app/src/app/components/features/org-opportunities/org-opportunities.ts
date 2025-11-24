import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VolunteerService } from '../../../services/volunteer.service';
import { Organization } from '../../../interfaces/organization';
import { AddOpportunityModalComponent } from './add-opportunity-modal/add-opportunity-modal';

@Component({
  selector: 'app-org-opportunities',
  standalone: true,
  imports: [CommonModule, AddOpportunityModalComponent],
  templateUrl: './org-opportunities.html',
  styleUrl: './org-opportunities.scss'
})
export class OrgOpportunitiesComponent implements OnInit {
  organization: Organization | undefined;
  loading = true;
  showAddModal = false;

  constructor(private volunteerService: VolunteerService) { }

  ngOnInit() {
    this.loadOrganizationData();
  }

  loadOrganizationData() {
    this.loading = true;
    this.volunteerService.getCurrentOrganization().subscribe(org => {
      this.organization = org;
      this.loading = false;
    });
  }

  openAddModal() {
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  onSaveOpportunity(description: string) {
    if (this.organization) {
      this.volunteerService.addOpportunity(this.organization.id, description);
      this.closeAddModal();
      // Reload data to reflect changes
      this.loadOrganizationData();
    }
  }
}
