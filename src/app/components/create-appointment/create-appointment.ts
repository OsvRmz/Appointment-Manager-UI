import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AvailabilityService, TimeSlotResponse } from '../../services/availability';
import { AppointmentService, CreateAppointmentDto } from '../../services/appointment';

@Component({
  selector: 'app-create-appointment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-appointment.html',
  styleUrls: ['./create-appointment.css']
})
export class CreateAppointmentComponent implements OnInit {
  services = [
    { id: 1, name: 'Corte de Cabello' },
    { id: 2, name: 'Consulta Médica General' }
  ];
  selectedServiceId = 1;
  selectedDate = new Date().toISOString().split('T')[0];
  slots: TimeSlotResponse[] = [];
  selectedSlot: TimeSlotResponse | null = null;
  notes = '';
  errorMessage = '';

  constructor(
    private availabilityService: AvailabilityService,
    private appointmentService: AppointmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.searchSlots();
  }

  searchSlots() {
    this.availabilityService.getAvailableSlots(this.selectedServiceId, this.selectedDate).subscribe({
      next: (data) => {
        this.slots = data;
        this.selectedSlot = null;
      },
      error: (err) => console.error(err)
    });
  }

  selectSlot(slot: TimeSlotResponse) {
    this.selectedSlot = slot;
  }

  createAppointment() {
    if (!this.selectedSlot) {
      this.errorMessage = 'Debe seleccionar un horario';
      return;
    }

    const dto: CreateAppointmentDto = {
      staffId: this.selectedSlot.staffId,
      serviceId: this.selectedServiceId,
      startTime: this.selectedSlot.startTime,
      notes: this.notes
    };

    this.appointmentService.createAppointment(dto).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error al crear cita';
      }
    });
  }
}