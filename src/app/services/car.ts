import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, doc, docData, addDoc, updateDoc, deleteDoc, query, where, CollectionReference } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Carro } from '../models/carro.model';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private firestore: Firestore = inject(Firestore);
  private authService: AuthService = inject(AuthService);
  
  // Nome da coleção principal
  private collectionName = 'carros';

  constructor() { }

  // ----------------------------------------------------
  // READ (Ler - Lista de Carros do Usuário Logado)
  // ----------------------------------------------------
  getCars(): Observable<Carro[]> {
    const userId = this.authService.getCurrentUserId();

    if (!userId) {
      console.error('Usuário não autenticado.');
      // Retorna um Observable vazio se não houver UID
      return new Observable<Carro[]>(observer => observer.next([]));
    }

    // Cria uma referência à coleção 'carros'
    const carCollection = collection(this.firestore, this.collectionName) as CollectionReference<Carro>;

    // Cria uma query: filtra todos os documentos onde 'userId' é igual ao UID do usuário
    const userQuery = query(carCollection, where('userId', '==', userId));

    // Retorna os dados da query, incluindo o ID do documento
    return collectionData(userQuery, { idField: 'id' });
  }

  // ----------------------------------------------------
  // READ (Ler - Detalhe de um Carro)
  // ----------------------------------------------------
  getCar(id: string): Observable<Carro | undefined> {
    const carDocRef = doc(this.firestore, `${this.collectionName}/${id}`);
    
    // Retorna os dados do documento, incluindo o ID do documento
    return docData(carDocRef, { idField: 'id' }) as Observable<Carro | undefined>;
  }

  // ----------------------------------------------------
  // CREATE (Criar)
  // ----------------------------------------------------
  async addCar(car: Omit<Carro, 'id' | 'userId'>): Promise<any> {
    const userId = this.authService.getCurrentUserId();
    
    if (!userId) {
      throw new Error('Usuário não autenticado. Não é possível adicionar o carro.');
    }

    const carData: Carro = {
      ...car,
      userId: userId // Adiciona o UID do usuário ao objeto Carro
    };

    const carCollection = collection(this.firestore, this.collectionName);
    return addDoc(carCollection, carData);
  }

  // ----------------------------------------------------
  // UPDATE (Atualizar)
  // ----------------------------------------------------
  async updateCar(car: Carro): Promise<void> {
    if (!car.id) {
        throw new Error('ID do carro é obrigatório para atualização.');
    }
    // Remove o ID do objeto antes de enviar ao Firestore (ele já está no doc() )
    const { id, ...carData } = car; 
    const carDocRef = doc(this.firestore, `${this.collectionName}/${id}`);
    
    // O Firestore só permite que o proprietário atualize, de acordo com as regras (veja 3.3)
    return updateDoc(carDocRef, carData as any);
  }

  // ----------------------------------------------------
  // DELETE (Deletar)
  // ----------------------------------------------------
  async deleteCar(id: string): Promise<void> {
    const carDocRef = doc(this.firestore, `${this.collectionName}/${id}`);
    return deleteDoc(carDocRef);
  }
}