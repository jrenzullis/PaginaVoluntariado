import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { VolunteerService } from '../../../services/volunteer.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, CommonModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
    private volunteerService = inject(VolunteerService);
    currentRole: 'organizer' | 'volunteer' | 'organization' = 'organizer';

    ngOnInit() {
        this.volunteerService.getRole().subscribe(role => this.currentRole = role);
    }

    toggleRole() {
        if (this.currentRole === 'organizer') {
            this.currentRole = 'volunteer';
        } else if (this.currentRole === 'volunteer') {
            this.currentRole = 'organization';
        } else {
            this.currentRole = 'organizer';
        }
        this.volunteerService.setRole(this.currentRole);
    }

    setRoleAs(role: 'organizer' | 'volunteer' | 'organization') {
        this.currentRole = role;
        this.volunteerService.setRole(role);
    }
}
