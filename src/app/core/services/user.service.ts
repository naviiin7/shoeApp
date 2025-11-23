import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../state/store/user/user.models';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'https://your-api-url/users'; // update if needed

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }
}
