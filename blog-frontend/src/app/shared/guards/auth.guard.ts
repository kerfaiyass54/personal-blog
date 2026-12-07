import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { LoginServiceService } from '../services/login-service.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private authService: LoginServiceService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    if (!this.authService.isLoggedIn()) {
      return this.router.createUrlTree(['/login']);
    }

    // This is a navigation/UX check only. Backend authorization remains authoritative.
    const allowedRoles = route.data['roles'] as string[] | undefined;
    const currentRole = sessionStorage.getItem('role');
    if (allowedRoles?.length && (!currentRole || !allowedRoles.includes(currentRole))) {
      return this.router.createUrlTree([
        currentRole === 'WRITER' ? '/writer' : '/reader'
      ]);
    }

    return true;
  }
}
