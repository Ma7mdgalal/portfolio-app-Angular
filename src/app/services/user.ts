import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private dataUrl = 'assets/data/users.json';
  private users$: Observable<User[]>;

  constructor(private http: HttpClient) {
    this.users$ = this.http
      .get<{ users: User[] }>(this.dataUrl)
      .pipe(map(res => res.users), shareReplay(1));
  }

  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getUserById(id: number): Observable<User | undefined> {
    return this.users$.pipe(
      map(users => users.find(u => u.id === id))
    );
  }
}
