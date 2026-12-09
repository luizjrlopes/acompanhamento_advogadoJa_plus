export type Role = 'cliente' | 'advogado' | 'admin';
export type Profile = Exclude<Role,'admin'>;
export type ProfileState = {complete:boolean;steps:string[]};
export interface User { id:string; name:string; accountType:Role; firstProfile?:Role; profiles?:Partial<Record<Profile,ProfileState>> }
export const hasProfile=(u:User|null|undefined,r:Role)=>!!u&&(r==='admin'?u.accountType==='admin':u.profiles?!!u.profiles[r]:u.accountType===r);
export const firstProfile=(u:User)=>u.firstProfile||u.accountType;
export type Draft = Record<string, string | boolean>;
