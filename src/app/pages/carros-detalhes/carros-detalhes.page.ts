import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-carros-detalhes',
  templateUrl: './carros-detalhes.page.html',
  styleUrls: ['./carros-detalhes.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class CarrosDetalhesPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
