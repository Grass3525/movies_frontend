import { Routes } from '@angular/router';
import { MovieList } from './movies/movie-list/movie-list';
import { Login } from './auth/login/login';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  { path: '', component: MovieList, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' },
];
