import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthUser } from '../../models/auth-user.model';
import { 
  ReactiveFormsModule, 
  FormBuilder, 
  FormGroup, 
  Validators,
  ValidationErrors,
  ValidatorFn,
  AbstractControl 
} from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { AuthService } from '../../services/auth';

// Função de validação customizada para checar se as senhas coincidem
const passwordsMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');
  
  return password && confirmPassword && password.value !== confirmPassword.value 
    ? { passwordsMatch: true } // Retorna um erro se não coincidirem
    : null; // Retorna null se coincidirem
};

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [IonicModule, CommonModule, ReactiveFormsModule, RouterLink]
})
export class RegisterPage implements OnInit {
  private authService = inject(AuthService);
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  credentials!: FormGroup;
  errorMessage: string = '';
  isLoading: boolean = false;

  ngOnInit() {
    this.credentials = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    }, {
      // Aplica o validador customizado no nível do FormGroup
      validators: [passwordsMatchValidator] 
    });
  }

  async register() {
    if (this.credentials.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const { email, password } = this.credentials.value;
      // Chama o método de registro do AuthService
      await this.authService.register({ email, password });
      
      // Sucesso: Redireciona para a lista de carros após o registro
      this.router.navigateByUrl('/cars', { replaceUrl: true });
      
    } catch (e: any) {
      if (e.code === 'auth/email-already-in-use') {
        this.errorMessage = 'Este email já está em uso. Tente outro ou faça login.';
      } else {
        this.errorMessage = 'Erro ao tentar registrar. Verifique os dados.';
        console.error('Firebase Register Error:', e);
      }
    } finally {
      this.isLoading = false;
    }
  }

  // Getters para facilitar o acesso aos FormControls no template
  get email() {
    return this.credentials.get('email');
  }
  
  get password() {
    return this.credentials.get('password');
  }

  get confirmPassword() {
    return this.credentials.get('confirmPassword');
  }
}
