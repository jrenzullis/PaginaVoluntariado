import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { VolunteerService } from '../../../services/volunteer.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  constructor(
    private volunteerService: VolunteerService,
    private router: Router
  ) { }

  onLogin() {
    // Simulate login (in a real app, verify credentials first)
    this.volunteerService.login();
    this.router.navigate(['/dashboard']);
  }
}
