import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('accessToken');
  const router = inject(Router);

  const publicEndpoints = ['/api/users/register', '/api/users/login'];
  const isPublicRoute = publicEndpoints.some(endpoint => req.url.includes(endpoint));

  if (token && !isPublicRoute) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(req).pipe(
    catchError((error) => {
      if (error.status === 401 || error.status === 403) {
        if (!localStorage.getItem('authErrorHandled')) {
          localStorage.setItem('authErrorHandled', 'true');
          alert('Sua sessão expirou ou você não tem autorização. Faça login novamente.');
          router.navigate(['/auth/login']);
        }
      }
      return throwError(() => error);
    })
  );
};
