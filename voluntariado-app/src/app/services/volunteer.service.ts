import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Organization } from '../interfaces/organization';
import { Volunteer } from '../interfaces/volunteer';
import { DashboardMetrics } from '../interfaces/dashboard-metrics';
import { Match } from '../interfaces/match';

@Injectable({
    providedIn: 'root'
})
export class VolunteerService {

    private organizations: Organization[] = [
        {
            id: 1,
            name: 'Fundación Ayuda',
            type: 'ONG',
            location: 'Madrid',
            description: 'Ayuda a personas sin hogar',
            needs: ['Cocina', 'Logística'],
            status: 'pending'
        },
        {
            id: 2,
            name: 'Asociación Verde',
            type: 'Ambiental',
            location: 'Barcelona',
            description: 'Reforestación y limpieza',
            needs: ['Jardinería', 'Educación'],
            status: 'approved'
        },
        {
            id: 3,
            name: 'Centro Cultural',
            type: 'Cultural',
            location: 'Valencia',
            description: 'Promoción de la cultura local',
            needs: ['Arte', 'Música'],
            status: 'pending'
        }
    ];

    private volunteers: Volunteer[] = [
        {
            id: 1,
            name: 'María García',
            email: 'maria.garcia@gmail.com',
            skills: ['Educación', 'Comunicación', 'Inglés'],
            availability: 'Fines de semana',
            interests: ['Educación', 'Niños'],
            status: 'pending'
        },
        {
            id: 2,
            name: 'Juan Pérez',
            email: 'juan.perez@gmail.com',
            skills: ['Deportes', 'Organización'],
            availability: 'Tardes',
            interests: ['Deportes', 'Jóvenes'],
            status: 'pending'
        },
        {
            id: 3,
            name: 'Ana López',
            email: 'ana.lopez@gmail.com',
            skills: ['Arte', 'Diseño'],
            availability: 'Mañanas',
            interests: ['Arte', 'Cultura'],
            status: 'pending'
        },
        {
            id: 4,
            name: 'Carlos Ruiz',
            email: 'carlos.ruiz@gmail.com',
            skills: ['Informática', 'Matemáticas'],
            availability: 'Fines de semana',
            interests: ['Tecnología', 'Educación'],
            status: 'pending'
        },
        {
            id: 5,
            name: 'Laura Díaz',
            email: 'laura.diaz@gmail.com',
            skills: ['Música', 'Canto'],
            availability: 'Tardes',
            interests: ['Música', 'Eventos'],
            status: 'approved'
        }
    ];

    private matches: Match[] = [
        {
            id: 1,
            volunteerId: 1,
            volunteerName: 'María García',
            organizationId: 1,
            organizationName: 'Fundación Ayuda',
            status: 'pending',
            date: '2024-11-15'
        },
        {
            id: 2,
            volunteerId: 2,
            volunteerName: 'Juan Pérez',
            organizationId: 2,
            organizationName: 'Asociación Verde',
            status: 'pending',
            date: '2024-11-16'
        },
        {
            id: 3,
            volunteerId: 5,
            volunteerName: 'Laura Díaz',
            organizationId: 2,
            organizationName: 'Asociación Verde',
            status: 'approved',
            date: '2024-11-10'
        },
        {
            id: 4,
            volunteerId: 3,
            volunteerName: 'Ana López',
            organizationId: 3,
            organizationName: 'Centro Cultural',
            status: 'completed',
            date: '2024-11-01'
        }
    ];

    private metrics: DashboardMetrics = {
        volunteers: { total: 5, pending: 4 },
        organizations: { total: 2, pending: 2 },
        matches: { total: 2, pending: 4 },
        status: { completed: 1, pending: 0, accepted: 1 },
        rates: { acceptance: 20, completion: 10 }
    };

    // User Context
    private currentVolunteerId = 1; // Simulating logged in user (María García)
    private currentOrganizationId = 1; // Simulating logged in organization (Fundación Ayuda)
    private currentRole: 'organizer' | 'volunteer' | 'organization' = 'organizer'; // Default to organizer
    private isLoggedIn = false; // Track login state

    constructor() { }

    // Volunteer Methods
    getVolunteers(): Observable<Volunteer[]> {
        return of(this.volunteers);
    }

    acceptVolunteer(id: number): Observable<boolean> {
        const volunteer = this.volunteers.find(v => v.id === id);
        if (volunteer) {
            volunteer.status = 'approved';
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    rejectVolunteer(id: number): Observable<boolean> {
        const volunteer = this.volunteers.find(v => v.id === id);
        if (volunteer) {
            volunteer.status = 'rejected';
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    addVolunteer(volunteerData: Omit<Volunteer, 'id' | 'status'>): Observable<boolean> {
        const newId = Math.max(...this.volunteers.map(v => v.id), 0) + 1;
        const newVolunteer: Volunteer = {
            ...volunteerData,
            id: newId,
            status: 'pending'
        };
        this.volunteers.unshift(newVolunteer);
        this.updateMetrics();
        return of(true);
    }

    // Organization Methods
    getOrganizations(): Observable<Organization[]> {
        return of(this.organizations);
    }

    acceptOrganization(id: number): Observable<boolean> {
        const org = this.organizations.find(o => o.id === id);
        if (org) {
            org.status = 'approved';
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    rejectOrganization(id: number): Observable<boolean> {
        const org = this.organizations.find(o => o.id === id);
        if (org) {
            org.status = 'rejected';
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    addOrganization(orgData: Omit<Organization, 'id' | 'status'>): Observable<boolean> {
        const newId = Math.max(...this.organizations.map(o => o.id), 0) + 1;
        const newOrg: Organization = {
            ...orgData,
            id: newId,
            status: 'pending'
        };
        this.organizations.unshift(newOrg);
        this.updateMetrics();
        return of(true);
    }

    // Match Methods
    getMatches(): Observable<Match[]> {
        return of(this.matches);
    }

    acceptMatch(id: number): Observable<boolean> {
        const match = this.matches.find(m => m.id === id);
        if (match) {
            match.status = 'approved';
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    rejectMatch(id: number): Observable<boolean> {
        const match = this.matches.find(m => m.id === id);
        if (match) {
            match.status = 'rejected';
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    completeMatch(id: number): Observable<boolean> {
        const match = this.matches.find(m => m.id === id);
        if (match) {
            match.status = 'completed';
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    // Dashboard Metrics
    getDashboardMetrics(): Observable<DashboardMetrics> {
        return of(this.metrics);
    }

    private updateMetrics() {
        const pendingVolunteers = this.volunteers.filter(v => v.status === 'pending').length;
        const approvedVolunteers = this.volunteers.filter(v => v.status === 'approved').length;
        const totalVolunteers = this.volunteers.length;

        const pendingOrgs = this.organizations.filter(o => o.status === 'pending').length;
        const totalOrgs = this.organizations.length;

        this.metrics.volunteers.pending = pendingVolunteers;
        this.metrics.status.accepted = approvedVolunteers;
        this.metrics.rates.acceptance = totalVolunteers > 0 ? Math.round((approvedVolunteers / totalVolunteers) * 100) : 0;

        this.metrics.organizations.total = totalOrgs;
        this.metrics.organizations.pending = pendingOrgs;
    }

    // Role & Context Management
    getRole(): Observable<'organizer' | 'volunteer' | 'organization'> {
        return of(this.currentRole);
    }

    setRole(role: 'organizer' | 'volunteer' | 'organization') {
        this.currentRole = role;
    }

    getLoginState(): Observable<boolean> {
        return of(this.isLoggedIn);
    }

    login() {
        this.isLoggedIn = true;
    }

    logout() {
        this.isLoggedIn = false;
    }

    getCurrentUser(): Observable<Volunteer | undefined> {
        return of(this.volunteers.find(v => v.id === this.currentVolunteerId));
    }

    getCurrentOrganization(): Observable<Organization | undefined> {
        return of(this.organizations.find(o => o.id === this.currentOrganizationId));
    }

    // Opportunities Logic
    getOpportunitiesForUser(): Observable<Organization[]> {
        // Return organizations that the user hasn't applied to yet
        const appliedOrgIds = this.matches
            .filter(m => m.volunteerId === this.currentVolunteerId)
            .map(m => m.organizationId);

        return of(this.organizations.filter(org => !appliedOrgIds.includes(org.id) && org.status === 'approved'));
    }

    getMyOpportunities(): Observable<Organization[]> {
        // Return organizations where the user has an approved match
        const myOrgIds = this.matches
            .filter(m => m.volunteerId === this.currentVolunteerId && m.status === 'approved')
            .map(m => m.organizationId);

        return of(this.organizations.filter(org => myOrgIds.includes(org.id)));
    }

    applyToOrganization(orgId: number): Observable<boolean> {
        const volunteer = this.volunteers.find(v => v.id === this.currentVolunteerId);
        const organization = this.organizations.find(o => o.id === orgId);

        if (volunteer && organization) {
            const newMatch: Match = {
                id: Math.max(...this.matches.map(m => m.id), 0) + 1,
                volunteerId: volunteer.id,
                volunteerName: volunteer.name,
                organizationId: organization.id,
                organizationName: organization.name,
                status: 'pending',
                date: new Date().toISOString().split('T')[0]
            };
            this.matches.unshift(newMatch);
            this.updateMetrics();
            return of(true);
        }
        return of(false);
    }

    addOpportunity(orgId: number, opportunity: string): void {
        const org = this.organizations.find(o => o.id === orgId);
        if (org) {
            org.needs.push(opportunity);
        }
    }
}
