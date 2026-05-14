import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { XssComponent } from './pages/xss/xss.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';
import { IdorComponent } from './pages/idor/idor.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { CsrfComponent } from './pages/csrf/csrf.component';
import { FileUploadComponent } from './pages/file-upload/file-upload.component';
import { ClickjackingTargetComponent } from './pages/clickjacking-target/clickjacking-target.component';
import { ClickjackingDemoComponent } from './pages/clickjacking-demo/clickjacking-demo.component';



export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'xss', component: XssComponent },
    { path: 'login', component: LoginComponent },
    { path: 'idor', component: IdorComponent, canActivate: [authGuard] },
    { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
    { path: 'profile/:id', component: ProfileComponent, canActivate: [authGuard] },
    { path: 'csrf', component: CsrfComponent, canActivate: [authGuard] },
    { path: 'file-upload', component: FileUploadComponent, canActivate: [authGuard] },
    { path: 'clickjacking-target', component: ClickjackingTargetComponent },
    { path: 'clickjacking-demo', component: ClickjackingDemoComponent },
    { path: '**', redirectTo: '' },
];
