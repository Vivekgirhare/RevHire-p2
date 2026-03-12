import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobService } from '../../services/job.service';
import { Job } from '../../models/job.model';

@Component({
  selector: 'app-employer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container" style="padding: 40px 0;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
        <h1>Employer Dashboard</h1>
        <a routerLink="/employer/jobs/create" class="btn btn-success">Post New Job</a>
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 40px;">
        <div class="card" style="text-align: center; padding: 30px;">
          <h3 style="font-size: 36px; color: #007bff; margin-bottom: 10px;">{{ jobs.length }}</h3>
          <p>Total Jobs Posted</p>
        </div>
        <div class="card" style="text-align: center; padding: 30px;">
          <h3 style="font-size: 36px; color: #28a745; margin-bottom: 10px;">{{ activeJobs }}</h3>
          <p>Active Jobs</p>
        </div>
        <div class="card" style="text-align: center; padding: 30px;">
          <h3 style="font-size: 36px; color: #ffc107; margin-bottom: 10px;">{{ totalApplications }}</h3>
          <p>Total Applications</p>
        </div>
      </div>
      
      <h2>My Job Postings</h2>
      
      @if (loading) {
        <div class="loading">Loading jobs...</div>
      } @else if (jobs.length === 0) {
        <div class="card" style="text-align: center; padding: 40px;">
          <p>You haven't posted any jobs yet</p>
          <a routerLink="/employer/jobs/create" class="btn btn-primary">Post Your First Job</a>
        </div>
      } @else {
        @for (job of jobs; track job.id) {
          <div class="card" style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
              <div style="flex: 1;">
                <h3 style="color: #007bff; margin-bottom: 5px;">{{ job.title }}</h3>
                <div style="display: flex; gap: 15px; margin: 10px 0; color: #666; font-size: 14px;">
                  <span>📍 {{ job.location }}</span>
                  <span>💼 {{ job.jobType.replace('_', ' ') }}</span>
                  <span>📅 Posted: {{ job.postedDate | date }}</span>
                  <span class="badge badge-info">{{ job.applicationCount }} applications</span>
                  @if (job.active) {
                    <span class="badge badge-success">Active</span>
                  } @else {
                    <span class="badge badge-danger">Inactive</span>
                  }
                </div>
              </div>
              <div style="display: flex; gap: 10px;">
                <a [routerLink]="['/employer/jobs', job.id, 'applications']" class="btn btn-primary">View Applications</a>
                <a [routerLink]="['/employer/jobs', job.id, 'edit']" class="btn btn-secondary">Edit</a>
                <button (click)="toggleJobStatus(job.id)" class="btn btn-secondary">
                  {{ job.active ? 'Deactivate' : 'Activate' }}
                </button>
                <button (click)="deleteJob(job.id)" class="btn btn-danger">Delete</button>
              </div>
            </div>
          </div>
        }
      }
    </div>
  `,
  styles: []
})
export class EmployerDashboardComponent implements OnInit {
  jobs: Job[] = [];
  loading = false;
  activeJobs = 0;
  totalApplications = 0;

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.loading = true;
    this.jobService.getMyJobs().subscribe({
      next: (response) => {
        if (response.success) {
          this.jobs = response.data;
          this.activeJobs = this.jobs.filter(j => j.active).length;
          this.totalApplications = this.jobs.reduce((sum, j) => sum + j.applicationCount, 0);
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  toggleJobStatus(id: number): void {
    this.jobService.toggleJobStatus(id).subscribe({
      next: () => {
        this.loadJobs();
      }
    });
  }

  deleteJob(id: number): void {
    if (confirm('Are you sure you want to delete this job?')) {
      this.jobService.deleteJob(id).subscribe({
        next: () => {
          this.loadJobs();
        }
      });
    }
  }
}
