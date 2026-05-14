import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  userData: any;
  userId!: string;
  saveMessage: string = '';
  errorMessage: string = '';
  demoProfileLinks = ['1', '2', '3', '4', '5'];

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    if (!this.authService.isLogedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.route.paramMap.subscribe((params) => {
      const routeUserId = params.get('id');
      const currentUserId = this.authService.getCurrentUser()?.id?.toString();

      this.userId = routeUserId || currentUserId || '1';
      this.loadUser(this.userId);
    });
  }

  updateProfile() {
    this.saveMessage = '';
    this.errorMessage = '';

    this.http.post(`/api/user/${this.userId}/update`, this.userData)
      .subscribe({
        next: (data) => {
          this.userData = data;
          this.saveMessage = 'Profil frissítve.';
        },
        error: () => {
          this.errorMessage = 'A profil mentése nem sikerült. Ellenőrizd, hogy fut-e a backend.';
        }
      });
  }

  private loadUser(userId: string) {
    this.userData = null;
    this.saveMessage = '';
    this.errorMessage = '';

    this.http.get(`/api/user/${userId}`)
      .subscribe({
        next: (data) => {
          this.userData = data;
        },
        error: () => {
          this.userData = null;
          this.errorMessage = 'A profil betöltése nem sikerült. Ellenőrizd, hogy fut-e a backend, és létezik-e ez az ID.';
        }
      });
  }
}
