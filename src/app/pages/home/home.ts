import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user';
import { UserCard } from '../../components/user-card/user-card';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, UserCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {
  users:    User[] = [];
  filtered: User[] = [];
  searchQuery = '';
  loading = true;
  private destroy$ = new Subject<void>();

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (users) => {
          this.users    = users;
          this.filtered = users;
          this.loading  = false;
        },
        error: () => { this.loading = false; }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch() {
    const q = this.searchQuery.toLowerCase().trim();
    if (!q) { this.filtered = this.users; return; }
    this.filtered = this.users.filter(u =>
      u.name.toLowerCase().includes(q)  ||
      u.title.toLowerCase().includes(q) ||
      u.about.toLowerCase().includes(q) ||
      Object.values(u.skills).flat().some(s => s.toLowerCase().includes(q))
    );
  }

  clearSearch() {
    this.searchQuery = '';
    this.filtered = this.users;
  }

  trackById(_: number, user: User): number { return user.id; }
}
