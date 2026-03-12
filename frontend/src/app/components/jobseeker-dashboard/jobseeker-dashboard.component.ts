import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { JobSeekerService } from '../../services/jobseeker.service';
import { Application } from '../../models/application.model';
import { Job } from '../../models/job.model';

@Component({
  selector: 'app-jobseeker-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './jobseeker-dashboard.component.html',
  styleUrls: ['./jobseeker-dashboard.component.css']
})
export class JobSeekerDashboardComponent implements OnInit {
  applications: Application[] = [];
  savedJobs: Job[] = [];
  loading = false;

  constructor(
    private applicationService: ApplicationService,
    private jobSeekerService: JobSeekerService
  ) {}

  ngOnInit(): void {
    this.loadApplications();
    this.loadSavedJobs();
  }

  loadApplications(): void {
    this.applicationService.getMyApplications().subscribe({
      next: (response) => {
        if (response.success) {
          this.applications = response.data.slice(0, 5);
        }
      }
    });
  }

  loadSavedJobs(): void {
    this.jobSeekerService.getSavedJobs().subscribe({
      next: (response) => {
        if (response.success) {
          this.savedJobs = response.data.slice(0, 5);
        }
      }
    });
  }

  getStatusClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'APPLIED': 'badge-info',
      'UNDER_REVIEW': 'badge-warning',
      'SHORTLISTED': 'badge-success',
      'REJECTED': 'badge-danger',
      'WITHDRAWN': 'badge-secondary'
    };
    return statusMap[status] || 'badge-info';
  }

  getShortlistedCount(): number {
    return this.applications.filter(a => a.status === 'SHORTLISTED').length;
  }

  formatStatus(status: string): string {
    return status.replace('_', ' ');
  }

  formatJobType(jobType: string): string {
    return jobType.replace('_', ' ');
  }
}
