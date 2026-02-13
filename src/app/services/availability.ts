import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface TimeSlotResponse {
  startTime: string;
  endTime: string;
  staffId: number;
  staffName: string;
  serviceId: number;
  serviceName: string;
  servicePrice: number;
  isAvailable: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AvailabilityService {
  private apiUrl = `${environment.apiUrl}/Availability`;

  constructor(private http: HttpClient) {}

  getAvailableSlots(serviceId: number, date: string, staffId?: number): Observable<TimeSlotResponse[]> {
    let url = `${this.apiUrl}/slots?serviceId=${serviceId}&date=${date}`;
    if (staffId) url += `&staffId=${staffId}`;
    return this.http.get<TimeSlotResponse[]>(url);
  }
}