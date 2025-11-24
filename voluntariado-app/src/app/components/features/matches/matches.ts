import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VolunteerService } from '../../../services/volunteer.service';
import { Match } from '../../../interfaces/match';

@Component({
    selector: 'app-matches',
    imports: [CommonModule, FormsModule],
    templateUrl: './matches.html',
    styleUrl: './matches.scss'
})
export class MatchesComponent implements OnInit {
    private volunteerService = inject(VolunteerService);

    activeTab: 'pendientes' | 'completados' = 'pendientes';
    matches: Match[] = [];
    loading = true;
    currentRole: 'organizer' | 'volunteer' | 'organization' = 'organizer';
    searchTerm = '';

    ngOnInit() {
        this.volunteerService.getRole().subscribe(role => {
            this.currentRole = role;
            this.loadMatches();
        });
    }

    loadMatches() {
        this.loading = true;
        this.volunteerService.getMatches().subscribe(data => {
            if (this.currentRole === 'volunteer') {
                // Filter matches for current volunteer
                this.volunteerService.getCurrentUser().subscribe(user => {
                    if (user) {
                        this.matches = data.filter(m => m.volunteerId === user.id);
                    }
                    this.loading = false;
                });
            } else if (this.currentRole === 'organization') {
                // Filter matches for current organization
                this.volunteerService.getCurrentOrganization().subscribe(org => {
                    if (org) {
                        this.matches = data.filter(m => m.organizationId === org.id);
                    }
                    this.loading = false;
                });
            } else {
                this.matches = data;
                this.loading = false;
            }
        });
    }

    get filteredMatches() {
        let filtered = this.activeTab === 'pendientes'
            ? this.matches.filter(m => m.status === 'pending')
            : this.matches.filter(m => m.status === 'completed');

        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(m =>
                m.volunteerName.toLowerCase().includes(term) ||
                m.organizationName.toLowerCase().includes(term)
            );
        }

        return filtered;
    }

    get pendingCount() {
        return this.matches.filter(m => m.status === 'pending').length;
    }

    acceptMatch(id: number) {
        this.volunteerService.acceptMatch(id).subscribe(success => {
            if (success) {
                this.loadMatches();
            }
        });
    }

    rejectMatch(id: number) {
        this.volunteerService.rejectMatch(id).subscribe(success => {
            if (success) {
                this.loadMatches();
            }
        });
    }

    complete(id: number) {
        this.volunteerService.completeMatch(id).subscribe(success => {
            if (success) {
                this.loadMatches();
            }
        });
    }
}
