import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, KeyValuePipe, SlicePipe, TitleCasePipe } from '@angular/common';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [RouterLink, NgFor, KeyValuePipe, SlicePipe, TitleCasePipe],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css'
})
export class UserCard {
  @Input() user!: User;

  getSkillCount(): number {
    return Object.values(this.user.skills).flat().length;
  }

  getInitials(): string {
    return this.user.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    // Hide the broken image and show the initials fallback sibling
    img.style.display = 'none';
    const fallback = img.nextElementSibling as HTMLElement | null;
    if (fallback?.classList.contains('avatar-initials')) {
      fallback.style.display = 'flex';
    }
  }
}
