import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, user } from '@angular/fire/auth';
import { first, map } from 'rxjs/operators';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  return user(auth).pipe(
    first(),
    map(u => {
      if (u) {
        return true; // Usuário logado, permite acesso
      }
      // Usuário não logado, redireciona para a página de login
      router.navigateByUrl('/login');
      return false;
    })
  );
};