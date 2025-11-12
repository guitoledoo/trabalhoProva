// src/app/firebase.config.ts

import { environment } from '../environments/environment';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Sua configuração do Firebase (copiada do Console)
export const firebaseConfig = (environment as any).firebaseConfig;

// Inicializa o Firebase
export const app = initializeApp(firebaseConfig);

// Exporta os serviços que você usará
export const auth = getAuth(app);
export const firestore = getFirestore(app);