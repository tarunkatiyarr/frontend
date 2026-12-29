
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RsvpService } from '../../services/rsvp';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-rsvp',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './rsvp.html',
  styleUrl: './rsvp.css'
})
export class Rsvp {

  private rsvpService = inject(RsvpService);
  private toastr = inject(ToastrService);

  guest = {
    name: '',
    attendance: '',
    message: ''
  };

  submitted = false;
  loading = false;
  errorMessage = '';

  submitRsvp() {

    if (this.loading) return;

    // Basic validation
    if (!this.guest.name.trim()) {
      this.errorMessage = 'Please enter your name.';
      return;
    }

    if (!this.guest.attendance) {
      this.errorMessage = 'Please select your attendance.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const rsvpData = {
      name: this.guest.name.trim(),
      attendance: this.guest.attendance,
      message: this.guest.message.trim()
    };

    this.rsvpService.submitRsvp(rsvpData).subscribe({

      next: (response) => {
        if (response.success) {
          this.submitted = true;
          this.toastr.success(
            'Your RSVP has been submitted successfully!',
            'Thank You!'
          );
        } else {
          this.errorMessage = response.message || 'Unable to submit RSVP.';
        }

        this.loading = false;
      },

      error: (error) => {
        console.error('RSVP submission error:', error);

        this.errorMessage =
          error.error?.message || 'Something went wrong. Please try again.';
        this.toastr.error(
          'Something went wrong. Please try again.',
          'Error'
        );

        this.loading = false;
      }

    });
  }
}




