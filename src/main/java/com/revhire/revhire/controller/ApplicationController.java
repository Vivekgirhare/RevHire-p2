// This layer handles HTTP requests from frontend and forward to service.
package com.revhire.revhire.controller;

import com.revhire.revhire.dto.ApiResponse;
import com.revhire.revhire.dto.ApplicationDetailResponse;
import com.revhire.revhire.dto.ApplicationRequest;
import com.revhire.revhire.dto.ApplicationResponse;
import com.revhire.revhire.entity.JobApplication;
import com.revhire.revhire.entity.User;
import com.revhire.revhire.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping
    public ResponseEntity<ApiResponse<ApplicationResponse>> applyForJob(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody ApplicationRequest request) {
        ApplicationResponse response = applicationService.applyForJob(user, request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Application submitted successfully", response));
    }

    @GetMapping("/my-applications")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getMyApplications(
            @AuthenticationPrincipal User user) {
        List<ApplicationResponse> applications = applicationService.getMyApplications(user);
        return ResponseEntity.ok(new ApiResponse<>(true, "Applications retrieved successfully", applications));
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getJobApplications(
            @AuthenticationPrincipal User user,
            @PathVariable Long jobId) {
        List<ApplicationResponse> applications = applicationService.getJobApplications(user, jobId);
        return ResponseEntity.ok(new ApiResponse<>(true, "Job applications retrieved successfully", applications));
    }
    
    @GetMapping("/{applicationId}/details")
    public ResponseEntity<ApiResponse<ApplicationDetailResponse>> getApplicationDetails(
            @AuthenticationPrincipal User user,
            @PathVariable Long applicationId) {
        ApplicationDetailResponse details = applicationService.getApplicationDetails(user, applicationId);
        return ResponseEntity.ok(new ApiResponse<>(true, "Application details retrieved successfully", details));
    }

    @PatchMapping("/{applicationId}/status")
    public ResponseEntity<ApiResponse<ApplicationResponse>> updateApplicationStatus(
            @AuthenticationPrincipal User user,
            @PathVariable Long applicationId,
            @RequestParam JobApplication.ApplicationStatus status,
            @RequestParam(required = false) String comments) {
        ApplicationResponse response = applicationService.updateApplicationStatus(user, applicationId, status, comments);
        return ResponseEntity.ok(new ApiResponse<>(true, "Application status updated successfully", response));
    }

    @PatchMapping("/{applicationId}/withdraw")
    public ResponseEntity<ApiResponse<Void>> withdrawApplication(
            @AuthenticationPrincipal User user,
            @PathVariable Long applicationId,
            @RequestParam(required = false) String reason) {
        applicationService.withdrawApplication(user, applicationId, reason);
        return ResponseEntity.ok(new ApiResponse<>(true, "Application withdrawn successfully", null));
    }
}
