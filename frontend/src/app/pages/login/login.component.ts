import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMsg: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login() {
    if(!this.username || !this.password) {
      this.errorMsg = 'Minden mező kitöltése kötelező!';
      return;
    }

    this.authService.login(this.username, this.password)
    .subscribe((res: any) =>{
      if(res.error){
        this.errorMsg = 'Hibás felhasználónév vagy jelszó!';
        return;
      }

      this.authService.setUser(res);
      this.router.navigate(['/idor']); //Not yet exists
    });
  }
}
