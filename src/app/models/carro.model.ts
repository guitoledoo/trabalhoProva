export interface Carro {
  id?: string; // ID do documento no Firestore
  marca: string;
  modelo: string;
  ano: number;
  cor: string;
  valor: number;
  userId: string; // CHAVE PRINCIPAL para segregar dados
}