import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [NgFor, NgIf, TitleCasePipe, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit, OnDestroy {
  user: User | undefined;
  loading  = true;
  notFound = false;
  skillKeys: string[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private route:       ActivatedRoute,
    private router:      Router,
    private userService: UserService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(id) || id <= 0) { this.notFound = true; this.loading = false; return; }

    this.userService.getUserById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (user) => {
          if (!user) { this.notFound = true; }
          else { this.user = user; this.skillKeys = Object.keys(user.skills); }
          this.loading = false;
        },
        error: () => { this.notFound = true; this.loading = false; }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  goBack() { this.router.navigate(['/']); }

  printCV() { window.print(); }

  downloadCV() {
    if (!this.user) return;
    const link = document.createElement('a');
    link.href = this.user.cvUrl;
    link.download = `${this.user.name.replace(/\s+/g, '-')}-CV.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  getInitials(): string {
    if (!this.user) return '';
    return this.user.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    const fallback = img.nextElementSibling as HTMLElement | null;
    if (fallback?.classList.contains('avatar-fallback')) {
      fallback.style.display = 'flex';
    }
  }
}
