export interface UsuarioOperador {
  rut: string;
  password: string;
  rol: string;
  fecha_creacion: string;
  activo: number;        
}

export const LISTA_OPERADORES: UsuarioOperador[] = [
  { 
    rut: '1-9', 
    password: '1234', 
    rol: 'ADMIN', 
    fecha_creacion: '26/01/2026', 
    activo: 1 
  }
];