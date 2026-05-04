import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { XssComponent } from './pages/xss/xss.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';
import { IdorComponent } from './pages/idor/idor.component';
import { ProfileComponent } from './pages/profile/profile.component';



export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'xss', component: XssComponent },
    { path: 'login', component: LoginComponent },
    { path: 'idor', component: IdorComponent, canActivate: [authGuard] },
    { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: '' },
];