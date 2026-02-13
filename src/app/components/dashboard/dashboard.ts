import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppointmentService, AppointmentResponse } from '../../services/appointment';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  appointments: AppointmentResponse[] = [];
  loading = true;

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef   
  ) {}

  ngOnInit(): void {
    this.loadMyAppointments();
  }

  loadMyAppointments(): void {
    this.appointmentService.getMyAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.loading = false;
        this.cdr.detectChanges();   
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  logout() {
    this.authService.logout();
    window.location.reload();
  }

  cancelAppointment(id: number) {
    const reason = prompt('Motivo de cancelación:');
    if (reason) {
      this.appointmentService.cancelAppointment(id, reason).subscribe({
        next: () => {
          this.appointments = this.appointments.filter(a => a.id !== id);
          this.cdr.detectChanges(); // <-- TAMBIÉN AQUÍ
        },
        error: (err) => alert(err.error?.message || 'Error al cancelar')
      });
    }
  }
}