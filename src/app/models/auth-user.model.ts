export interface AuthUser {
  email: string;
  // A senha é opcional aqui caso queiramos usar a interface para outras operações
  // que só precisam do email, mas ela será tratada como obrigatória no serviço para login/registro.
  password?: string;
}
