import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { DataService, Car } from '../../services/data.service';
import { Router } from '@angular/router';
import { getAuth } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cars',
  standalone: true,
  templateUrl: './cars.page.html',
  styleUrls: ['./cars.page.scss'],
  imports: [IonicModule, CommonModule],
})
export class CarsPage implements OnInit {
  private dataService = inject(DataService);
  private router = inject(Router);
  private alertController = inject(AlertController);
  private toastController = inject(ToastController);
  private auth = getAuth();

  cars$!: Observable<Car[]>;

  ngOnInit() {
    // Inicializa o Observable de carros buscando do DataService
    this.cars$ = this.dataService.getCars();
  }

  // --- AÇÕES DE NAVEGAÇÃO ---

  /** Navega para a página de adicionar carro. */
  goToAddCar() {
    this.router.navigateByUrl('/cars/new');
  }

  /** Navega para a página de edição de carro. */
  goToEditCar(id: string) {
    this.router.navigateByUrl(`/cars/edit/${id}`);
  }

  // --- AÇÕES DE CRUD ---
  
  /** Confirma e deleta um carro. */
  async deleteCar(car: Car) {
    const alert = await this.alertController.create({
      header: 'Confirmar Exclusão',
      message: `Tem certeza que deseja deletar o carro: ${car.brand} ${car.model}?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Deletar',
          handler: async () => {
            try {
              await this.dataService.deleteCar(car.id!);
              this.presentToast('Carro excluído com sucesso!', 'success');
            } catch (e) {
              this.presentToast('Erro ao excluir carro.', 'danger');
              console.error('Error deleting car:', e);
            }
          },
        },
      ],
    });
    await alert.present();
  }

  // --- AÇÕES DE AUTENTICAÇÃO ---

  /** Faz logout e redireciona para a tela de login. */
  async logout() {
    try {
      await this.auth.signOut();
      this.presentToast('Logout realizado.', 'primary');
      this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (e) {
      this.presentToast('Erro ao sair.', 'danger');
      console.error('Error signing out:', e);
    }
  }

  // --- UTILITÁRIOS ---

  async presentToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message: message,
      duration: 3000,
      position: 'bottom',
      color: color,
    });
    toast.present();
  }
}
