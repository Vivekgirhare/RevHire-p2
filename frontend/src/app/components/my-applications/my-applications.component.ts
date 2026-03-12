import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { Application } from '../../models/application.model';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container" style="padding: 40px 0;">
      <h1>My Applications</h1>
      @if (loading) {
        <div class="loading">Loading applications...</div>
      } @else if (applications.length === 0) {
        <div class="card" style="text-align: center; padding: 40px;">
          <p>You haven't applied to any jobs yet</p>
          <a routerLink="/jobs" class="btn btn-primary">Browse Jobs</a>
        </div>
      } @else {
        @for (app of applications; track app.id) {
          <div class="card" style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
              <div style="flex: 1;">
                <h3 style="color: #007bff; margin-bottom: 5px;">{{ app.jobTitle }}</h3>
                <p style="color: #666;">{{ app.companyName }}</p>
                <p style="margin: 10px 0;"><strong>Status:</strong> <span [class]="'badge ' + getStatusClass(app.status)">{{ app.status.replace('_', ' ') }}</span></p>
                <p style="color: #666; font-size: 14px;">Applied: {{ app.appliedAt | date:'medium' }}</p>
                
                @if (app.employerComments) {
                  <div style="margin-top: 15px; padding: 15px; background: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
                    <strong style="color: #856404;">📝 Employer Feedback:</strong>
                    <p style="margin-top: 8px; color: #856404;">{{ app.employerComments }}</p>
                  </div>
                }
              </div>
              @if (app.status === 'APPLIED' || app.status === 'UNDER_REVIEW') {
                <button (click)="withdrawApplication(app.id)" class="btn btn-danger" style="margin-left: 15px;">Withdraw</button>
              }
            </div>
          </div>
        }
      }
    </div>
  `,
  styles: []
})
export class MyApplicationsComponent implements OnInit {
  applications: Application[] = [];
  loading = false;

  constructor(private applicationService: ApplicationService) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.loading = true;
    this.applicationService.getMyApplications().subscribe({
      next: (response) => {
        if (response.success) {
          this.applications = response.data;
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  withdrawApplication(id: number): void {
    if (confirm('Are you sure you want to withdraw this application?')) {
      this.applicationService.withdrawApplication(id).subscribe({
        next: () => {
          this.loadApplications();
        }
      });
    }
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
}
