import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router'; 
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { AuthUser } from '../../models/auth-user.model';
// CORREÇÃO 1: Importa IonicModule do pacote principal
import { IonicModule } from '@ionic/angular'; 

// CORREÇÃO 2: Mantemos o caminho. Se o erro TS2307 persistir, verifique o nome do arquivo no seu sistema.
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  // CORREÇÃO 3: Agora as importações são válidas
  imports: [IonicModule, CommonModule, ReactiveFormsModule, RouterLink] 
})
export class LoginPage implements OnInit {
  private authService = inject(AuthService);
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  credentials!: FormGroup;
  errorMessage: string = '';
  isLoading: boolean = false;

  ngOnInit() {
    this.credentials = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async login() {
    if (this.credentials.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const { email, password } = this.credentials.value;
      // CORREÇÃO 4: Acessa o serviço injetado corretamente (authService)
      await this.authService.login({ email, password }); 
      
      // Sucesso: Redireciona para a lista de carros
      this.router.navigateByUrl('/cars', { replaceUrl: true });
      
    } catch (e: any) {
      // TS2571: O tratamento 'e: any' é uma forma de evitar o 'unknown', 
      // mas o ideal é a verificação 'instanceof Error'. Aqui, o ': any' é mais prático para o Firebase.
      if (e.code === 'auth/invalid-credential') {
        this.errorMessage = 'Credenciais inválidas. Verifique seu email e senha.';
      } else if (e.code === 'auth/user-disabled') {
        this.errorMessage = 'Esta conta foi desativada.';
      } else {
        this.errorMessage = 'Erro ao tentar fazer login. Tente novamente.';
        console.error('Firebase Login Error:', e);
      }
    } finally {
      this.isLoading = false;
    }
  }

  get email() {
    return this.credentials.get('email');
  }
  
  get password() {
    return this.credentials.get('password');
  }
}
