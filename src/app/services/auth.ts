import { inject, Injectable } from '@angular/core';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { AuthUser } from '../models/auth-user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = getAuth();

  constructor() {
    // Observa mudanças no estado de autenticação
    this.auth.onAuthStateChanged(user => {
      // Opcional: Aqui você pode emitir o estado do usuário via BehaviorSubject se precisar
      if (user) {
        console.log('User is logged in:', user.uid);
      } else {
        console.log('User is logged out.');
      }
    });
  }

  /**
   * Tenta registrar um novo usuário.
   * @throws {FirebaseError} Se a operação falhar.
   */
  async register(credentials: AuthUser): Promise<void> {
    const { email, password } = credentials;
    // O Firebase lança um erro se a operação falhar.
    if (!email || !password) {
      throw new Error('Email and password must be provided.');
    }
    await createUserWithEmailAndPassword(this.auth, email, password);
  }

  /**
   * Tenta fazer login com email e senha.
   * @throws {FirebaseError} Se a operação falhar.
   */
  async login(credentials: AuthUser): Promise<void> {
    const { email, password } = credentials;
    if (!email || !password) {
      throw new Error('Email and password must be provided.');
    }
    await signInWithEmailAndPassword(this.auth, email, password);
  }

  /**
   * Faz o logout do usuário.
   */
  async logout(): Promise<void> {
    await signOut(this.auth);
  }
}
