import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VolunteerService } from '../../../services/volunteer.service';
import { Organization } from '../../../interfaces/organization';
import { AddOrganizationModalComponent } from './add-organization-modal/add-organization-modal';

@Component({
    selector: 'app-organizations',
    imports: [CommonModule, AddOrganizationModalComponent],
    templateUrl: './organizations.html',
    styleUrl: './organizations.scss'
})
export class OrganizationsComponent implements OnInit {
    private volunteerService = inject(VolunteerService);

    activeTab: 'pendientes' | 'aprobadas' = 'pendientes';
    organizations: Organization[] = [];
    loading = true;
    showAddModal = false;

    ngOnInit() {
        this.loadOrganizations();
    }

    loadOrganizations() {
        this.loading = true;
        this.volunteerService.getOrganizations().subscribe(data => {
            this.organizations = data;
            this.loading = false;
        });
    }

    get filteredOrganizations() {
        if (this.activeTab === 'pendientes') {
            return this.organizations.filter(o => o.status === 'pending');
        } else {
            return this.organizations.filter(o => o.status === 'approved');
        }
    }

    get pendingCount() {
        return this.organizations.filter(o => o.status === 'pending').length;
    }

    accept(id: number) {
        this.volunteerService.acceptOrganization(id).subscribe(success => {
            if (success) {
                this.loadOrganizations();
            }
        });
    }

    reject(id: number) {
        this.volunteerService.rejectOrganization(id).subscribe(success => {
            if (success) {
                this.loadOrganizations();
            }
        });
    }

    openAddModal() {
        this.showAddModal = true;
    }

    closeAddModal() {
        this.showAddModal = false;
    }

    onSaveOrganization(orgData: Omit<Organization, 'id' | 'status'>) {
        this.volunteerService.addOrganization(orgData).subscribe(success => {
            if (success) {
                this.loadOrganizations();
                this.closeAddModal();
                this.activeTab = 'pendientes';
            }
        });
    }
}
