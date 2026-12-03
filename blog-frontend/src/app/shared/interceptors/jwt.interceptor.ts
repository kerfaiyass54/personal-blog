import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { LoginServiceService } from '../services/login-service.service';
import { environment } from '../../environment';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  private readonly apiOrigin = new URL(environment.springApiUrl).origin;

  constructor(
    private authService: LoginServiceService,
    private router: Router
  ) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Never leak bearer tokens to third-party AI services or arbitrary external URLs.
    const requestOrigin = new URL(req.url, environment.springApiUrl).origin;
    const isBackendRequest = requestOrigin === this.apiOrigin;
    const token = isBackendRequest ? this.authService.getToken() : null;

    const request = token
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (isBackendRequest && error.status === 401) {
          this.authService.logout();
          this.router.navigate(['/login'], { replaceUrl: true });
        }
        return throwError(() => error);
      })
    );
  }
}
