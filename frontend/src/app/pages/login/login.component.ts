import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

interface DemoUser {
  username: string;
  password: string;
  note: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMsg: string = '';

  demoUsers: DemoUser[] = [
    { username: 'alice', password: 'alice123', note: 'Alap demo felhasználó' },
    { username: 'bob', password: 'bob123', note: 'IDOR összehasonlításhoz' },
    { username: 'charlie', password: 'charlie123', note: 'Profil módosítási demóhoz' },
    { username: 'diana', password: 'diana123', note: 'További teszt profil' },
    { username: 'erik', password: 'erik123', note: 'CSRF/IDOR ellenőrzéshez' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  selectDemoUser(user: DemoUser) {
    this.username = user.username;
    this.password = user.password;
    this.errorMsg = '';
  }

  login() {
    if (!this.username || !this.password) {
      this.errorMsg = 'Minden mező kitöltése kötelező!';
      return;
    }

    this.authService.login(this.username, this.password)
      .subscribe((res: any) => {
        if (res.error) {
          this.errorMsg = 'Hibás felhasználónév vagy jelszó!';
          return;
        }

        this.authService.setUser(res);
        this.router.navigate(['/profile', res.id]);
      });
  }
}
