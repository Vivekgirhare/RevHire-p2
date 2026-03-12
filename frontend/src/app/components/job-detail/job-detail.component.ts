import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { JobService } from '../../services/job.service';
import { ApplicationService } from '../../services/application.service';
import { JobSeekerService } from '../../services/jobseeker.service';
import { AuthService } from '../../services/auth.service';
import { Job } from '../../models/job.model';
import { Resume } from '../../models/resume.model';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './job-detail.component.html',
  styleUrls: ['./job-detail.component.css']
})
export class JobDetailComponent implements OnInit {
  job: Job | null = null;
  loading = false;
  showApplyForm = false;
  coverLetter = '';
  hasResume = false;
  resume: Resume | null = null;
  applying = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private jobService: JobService,
    private applicationService: ApplicationService,
    private jobSeekerService: JobSeekerService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadJob(id);
    if (this.authService.isJobSeeker()) {
      this.checkResume();
    }
  }

  checkResume(): void {
    this.jobSeekerService.getResume().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.hasResume = true;
          this.resume = response.data;
        } else {
          this.hasResume = false;
        }
      },
      error: () => {
        this.hasResume = false;
      }
    });
  }

  loadJob(id: number): void {
    this.loading = true;
    this.jobService.getJobById(id).subscribe({
      next: (response) => {
        if (response.success) {
          this.job = response.data;
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.router.navigate(['/jobs']);
      }
    });
  }

  toggleApplyForm(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.showApplyForm = !this.showApplyForm;
  }

  onApply(): void {
    if (!this.job) return;
    
    if (!this.hasResume) {
      this.errorMessage = 'Please create a resume first';
      return;
    }

    this.applying = true;
    this.errorMessage = '';
    this.successMessage = '';

    // For now, use a dummy resumeId since backend doesn't support it yet
    this.applicationService.applyForJob({
      jobId: this.job.id,
      coverLetter: this.coverLetter || undefined,
      resumeId: 1 // Temporary: backend will be updated to handle this
    }).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Application submitted successfully!';
          this.showApplyForm = false;
          this.coverLetter = '';
        }
        this.applying = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to submit application';
        this.applying = false;
      }
    });
  }
}
