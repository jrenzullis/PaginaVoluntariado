import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VolunteerService } from '../../../services/volunteer.service';
import { DashboardMetrics } from '../../../interfaces/dashboard-metrics';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  private volunteerService = inject(VolunteerService);
  metrics: DashboardMetrics | null = null;

  ngOnInit() {
    this.volunteerService.getDashboardMetrics().subscribe(data => {
      this.metrics = data;
    });
  }
}
