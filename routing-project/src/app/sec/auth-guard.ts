import { inject } from '@angular/core';
import {  CanActivateChildFn, CanActivateFn, CanMatchFn, RedirectCommand, Router } from '@angular/router';
import { AuthService } from './auth-service';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const isLogged = authService.isAutheticated;
  const router = inject(Router);

  if(!isLogged){
    return new RedirectCommand(router.createUrlTree(['/login'], {
      queryParams: {
        returnUrl: state.url
      }
    }))
  }
  return true;
};

export const authGuardChild: CanActivateChildFn = (route, state) =>{
  const authService = inject(AuthService);
  return authService.isAutheticated;
}

export const hasRole: CanMatchFn = (route, state) =>{
  const authService = inject(AuthService);

  return authService.hasRole();
}
