import { inject, Injectable } from '@angular/core';
import { Firestore, collection, collectionData, doc, docData, addDoc, updateDoc, deleteDoc, query, where, getDocs } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { getAuth } from '@angular/fire/auth';
import { filter, map, switchMap, take } from 'rxjs/operators';
import { Router } from '@angular/router';

// Interface para garantir a tipagem dos objetos de carro
export interface Car {
  id?: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  price: number;
  userId: string; // Chave para vincular o carro ao usuário
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private firestore = inject(Firestore);
  private auth = getAuth();
  private router = inject(Router);

  // Caminho da coleção de carros dentro do ID do usuário logado
  private get carCollectionPath(): string {
    const userId = this.auth.currentUser?.uid;
    // Usando o projectId como appId (conforme environment.ts)
    const appId = 'crud-carros-7a039'; 
    // Retorna a coleção privada do usuário: /artifacts/{appId}/users/{userId}/cars
    return userId ? `artifacts/${appId}/users/${userId}/cars` : '';
  }

  // --- MÉTODOS PÚBLICOS DE CRUD ---

  /**
   * Obtém a lista de carros do usuário logado em tempo real.
   * Redireciona para login se não houver usuário.
   */
  getCars(): Observable<Car[]> {
    // Escuta mudanças de autenticação
    return new Observable<string | null>(subscriber => {
      // Usamos onAuthStateChanged para garantir que o userId seja obtido corretamente
      const unsubscribe = this.auth.onAuthStateChanged(user => {
        subscriber.next(user?.uid || null);
      });
      // Retorna a função de cleanup
      return unsubscribe;
    }).pipe(
      // Garante que o usuário esteja logado antes de buscar dados
      filter(userId => !!userId), 
      // Mapeia para a coleção e busca os dados
      switchMap(userId => {
        const carCollection = collection(this.firestore, this.carCollectionPath);
        // collectionData retorna Observable<Car[]> em tempo real (onSnapshot)
        return collectionData(carCollection, { idField: 'id' }) as Observable<Car[]>;
      })
    );
  }

  /**
   * Obtém um carro específico pelo ID.
   */
  getCar(id: string): Observable<Car | undefined> {
    const carDocRef = doc(this.firestore, `${this.carCollectionPath}/${id}`);
    return docData(carDocRef, { idField: 'id' }) as Observable<Car | undefined>;
  }

  /**
   * Adiciona um novo carro.
   */
  async addCar(car: Omit<Car, 'id' | 'userId'>): Promise<void> {
    const userId = this.auth.currentUser?.uid;
    if (!userId) {
      // Se não houver usuário, redireciona para login (como fallback de segurança)
      this.router.navigateByUrl('/login');
      return;
    }
    
    // Constrói o objeto Car completo
    const newCar: Omit<Car, 'id'> = {
      ...car,
      userId: userId,
      // Garante que year e price sejam números, pois formGroup os trata como string por padrão
      year: Number(car.year), 
      price: Number(car.price)
    };

    const carCollection = collection(this.firestore, this.carCollectionPath);
    await addDoc(carCollection, newCar);
  }

  /**
   * Atualiza um carro existente.
   */
  async updateCar(car: Car): Promise<void> {
    if (!car.id) throw new Error("ID do carro é necessário para atualização.");
    
    const carDocRef = doc(this.firestore, `${this.carCollectionPath}/${car.id}`);

    // Cria um objeto de atualização, removendo o ID e garantindo tipagem numérica
    const updateData = { 
        brand: car.brand,
        model: car.model,
        year: Number(car.year), 
        color: car.color, 
        price: Number(car.price)
    };
    
    await updateDoc(carDocRef, updateData);
  }

  /**
   * Deleta um carro.
   */
  async deleteCar(id: string): Promise<void> {
    const carDocRef = doc(this.firestore, `${this.carCollectionPath}/${id}`);
    await deleteDoc(carDocRef);
  }
}
