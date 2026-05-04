import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

interface User {
  id: number;
  username: string;
}

interface loginRequest {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private currentUser: User | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadFromStorage();
  }

  //Login
  login(username: string, password: string) {
    const body: loginRequest = {
      username,
      password
    };
    return this.http.post<User>('/api/user/login', body);
  }

  //Save user
  setUser(user: User) {
    this.currentUser = user;
    localStorage.setItem('user', JSON.stringify(user));
  }

  //Actual user
  getCurrentUser(): User | null {
    return this.currentUser;
  }

  //Login check
  isLogedIn(): boolean {
    return this.currentUser !== null;
  }

  //Logout
  logout() {
    this.currentUser = null;
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  //Private helper method
  private loadFromStorage() {
    const data = localStorage.getItem('user');
    if (data) {
      this.currentUser = JSON.parse(data);
    }
  }
}
