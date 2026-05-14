import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  template: `
  <nav class="navbar">
    <div class="navbar-container">
      <div class="navbar-content">
        <div class="navbar-items">

          <div class="navbar-brand">
            Vulnerable Web App Demo
          </div>

          <div class="navbar-links">
            <button routerLink="/" routerLinkActive="active" class="nav-button" [routerLinkActiveOptions]="{exact: true}"> Home </button>
            <button routerLink="/xss" routerLinkActive="active" class="nav-button"> Tárolt XSS </button>
            <button routerLink="/idor" routerLinkActive="active" class="nav-button"> IDOR </button>
            <button routerLink="/csrf" routerLinkActive="active" class="nav-button"> CSRF </button>
            <button routerLink="/file-upload" routerLinkActive="active" class="nav-button"> Fájl feltöltés </button>
            <button routerLink="/clickjacking-demo" routerLinkActive="active" class="nav-button"> Clickjacking </button>
            <button routerLink="/login" routerLinkActive="active" class="nav-button"> Login </button>
            <button routerLink="/profile" routerLinkActive="active" class="nav-button"> Profil </button>
          </div>
          
        </div>
      </div>
    </div>
  </nav>
  `,
  styleUrl: './app.component.scss',
  imports: [RouterLink, RouterLinkActive]
})
export class NavBar {}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'frontend';
  hideNavInFrameTarget = window.self !== window.top && window.location.pathname === '/clickjacking-target';
}
