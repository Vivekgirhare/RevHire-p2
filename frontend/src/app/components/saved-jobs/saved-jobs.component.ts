import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobSeekerService } from '../../services/jobseeker.service';
import { Job } from '../../models/job.model';

@Component({
  selector: 'app-saved-jobs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container" style="padding: 40px 0;">
      <h1>Saved Jobs</h1>
      
      @if (loading) {
        <div class="loading">Loading saved jobs...</div>
      } @else if (jobs.length === 0) {
        <div class="card" style="text-align: center; padding: 40px;">
          <p>You haven't saved any jobs yet</p>
          <a routerLink="/jobs" class="btn btn-primary">Browse Jobs</a>
        </div>
      } @else {
        @for (job of jobs; track job.id) {
          <div class="card" style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
              <div style="flex: 1;">
                <h3 style="color: #007bff; margin-bottom: 5px;">{{ job.title }}</h3>
                <p style="color: #666;">{{ job.companyName }}</p>
                <div style="display: flex; gap: 15px; margin: 10px 0; color: #666; font-size: 14px;">
                  <span>📍 {{ job.location }}</span>
                  <span>💼 {{ job.jobType.replace('_', ' ') }}</span>
                  <span>💰 {{ job.salaryRange }}</span>
                </div>
              </div>
              <div style="display: flex; gap: 10px;">
                <a [routerLink]="['/jobs', job.id]" class="btn btn-primary">View</a>
                <button (click)="unsaveJob(job.id)" class="btn btn-danger">Remove</button>
              </div>
            </div>
          </div>
        }
      }
    </div>
  `,
  styles: []
})
export class SavedJobsComponent implements OnInit {
  jobs: Job[] = [];
  loading = false;

  constructor(private jobSeekerService: JobSeekerService) {}

  ngOnInit(): void {
    this.loadSavedJobs();
  }

  loadSavedJobs(): void {
    this.loading = true;
    this.jobSeekerService.getSavedJobs().subscribe({
      next: (response) => {
        if (response.success) {
          this.jobs = response.data;
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  unsaveJob(jobId: number): void {
    this.jobSeekerService.unsaveJob(jobId).subscribe({
      next: () => {
        this.loadSavedJobs();
      }
    });
  }
}
