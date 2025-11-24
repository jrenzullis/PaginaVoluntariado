import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VolunteerService } from '../../../services/volunteer.service';
import { Organization } from '../../../interfaces/organization';

interface Opportunity {
    id: string;
    title: string;
    organizationName: string;
    location: string;
    date: string;
    ods: string[];
    skills: string[];
    orgId: number;
    status: 'pending' | 'approved';
}

@Component({
    selector: 'app-opportunities',
    imports: [CommonModule, FormsModule],
    templateUrl: './opportunities.html',
    styleUrl: './opportunities.scss'
})
export class OpportunitiesComponent implements OnInit {
    private volunteerService = inject(VolunteerService);

    activeTab: 'pendientes' | 'aprobados' = 'pendientes'; // Changed to match the screenshot tabs
    opportunities: Opportunity[] = [];
    loading = true;
    searchTerm = '';

    ngOnInit() {
        this.loadOpportunities();
    }

    loadOpportunities() {
        this.loading = true;
        // For now, we'll load all organizations and flatten them into opportunities
        // In a real app, we might have a specific endpoint for opportunities
        this.volunteerService.getOrganizations().subscribe(orgs => {
            this.opportunities = this.flattenOpportunities(orgs);
            this.loading = false;
        });
    }

    flattenOpportunities(orgs: Organization[]): Opportunity[] {
        const opportunities: Opportunity[] = [];

        orgs.forEach(org => {
            if (org.needs && org.needs.length > 0) {
                org.needs.forEach((need, index) => {
                    opportunities.push({
                        id: `${org.id}-${index}`,
                        title: need,
                        organizationName: org.name,
                        location: org.location,
                        date: '24/11/2025',
                        ods: ['ODS 4', 'ODS 7'],
                        skills: ['Educación', 'Comunicación'],
                        orgId: org.id,
                        status: org.status === 'approved' ? 'approved' : 'pending'
                    });
                });
            } else {
                opportunities.push({
                    id: `${org.id}-0`,
                    title: `Voluntariado en ${org.name}`,
                    organizationName: org.name,
                    location: org.location,
                    date: '24/11/2025',
                    ods: ['ODS 3', 'ODS 10'],
                    skills: ['General'],
                    orgId: org.id,
                    status: org.status === 'approved' ? 'approved' : 'pending'
                });
            }
        });

        return opportunities;
    }

    get filteredOpportunities() {
        let filtered = this.activeTab === 'pendientes'
            ? this.opportunities.filter(o => o.status === 'pending')
            : this.opportunities.filter(o => o.status === 'approved');

        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(o =>
                o.title.toLowerCase().includes(term) ||
                o.organizationName.toLowerCase().includes(term)
            );
        }

        return filtered;
    }

    apply(oppId: string) {
        console.log('Applying to opportunity', oppId);
    }
}
