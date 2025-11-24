import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VolunteerService } from '../../../services/volunteer.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  currentRole: 'organizer' | 'volunteer' | 'organization' = 'organizer';

  constructor(
    private volunteerService: VolunteerService,
    private router: Router
  ) { }

  ngOnInit() {
    this.volunteerService.getLoginState().subscribe(state => {
      this.isLoggedIn = state;
    });
    this.volunteerService.getRole().subscribe(role => {
      this.currentRole = role;
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  logout() {
    this.volunteerService.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  setRoleAs(role: 'organizer' | 'volunteer' | 'organization') {
    this.currentRole = role;
    this.volunteerService.setRole(role);
  }
}
