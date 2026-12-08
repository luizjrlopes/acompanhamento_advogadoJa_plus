export type Role = 'cliente' | 'advogado' | 'admin';
export interface User { id:string; name:string; accountType:Role }
export type Draft = Record<string, string | boolean>;
