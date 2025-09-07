import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from '../constants/constant';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {

  }

  registerUser(data: any): Observable<any> {
    if (data) {
      return this.http.post(API_URL + 'user/register', data);
    }
    return of({});
  }

  loginUser(data: any): Observable<any> {
    if (data) {
      return this.http.post(API_URL + 'user/login', data);
    }
    return of({});
  }

  loadAdminDashboard(userId: string) {
    if (userId) {
      return this.http.get(`${API_URL}user/admin/${userId}/dashboard`);
    }
    return of({});
  }

  loadUserDetails(userId: string): Observable<any> {
    if (userId) {
      return this.http.get(`${API_URL}user/${userId}`);
    }
    return of({})
  }
}
