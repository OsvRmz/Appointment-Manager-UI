import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CreateAppointmentDto {
  staffId: number;
  serviceId: number;
  startTime: string;
  notes?: string;
}

export interface AppointmentResponse {
  id: number;
  startTime: string;
  endTime: string;
  status: string;
  serviceName: string;
  servicePrice: number;
  clientName: string;
  staffName: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = `${environment.apiUrl}/Appointments`;

  constructor(private http: HttpClient) {}

  createAppointment(dto: CreateAppointmentDto): Observable<AppointmentResponse> {
    return this.http.post<AppointmentResponse>(this.apiUrl, dto);
  }

  getMyAppointments(): Observable<AppointmentResponse[]> {
    return this.http.get<AppointmentResponse[]>(`${this.apiUrl}/me`);
  }

  getAppointmentById(id: number): Observable<AppointmentResponse> {
    return this.http.get<AppointmentResponse>(`${this.apiUrl}/${id}`);
  }

  cancelAppointment(id: number, reason: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${id}/cancel`, { reason });
  }

  updateStatus(id: number, status: string, notes?: string): Observable<AppointmentResponse> {
    return this.http.put<AppointmentResponse>(`${this.apiUrl}/${id}/status`, { status, notes });
  }
}