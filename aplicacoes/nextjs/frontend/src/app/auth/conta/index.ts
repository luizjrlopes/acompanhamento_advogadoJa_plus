export type Channel='WhatsApp'|'Ligação'|'E-mail';
export type Preferences={channels:Channel[];time:string;notifications:boolean;location:boolean;marketing:boolean};
export type Day={active:boolean;start:string;end:string};
export type Profile={name:string;email:string;phone:string};
export type Notification={id:string;title:string;message:string;read:boolean;createdAt:string;destination?:string};
export interface AccountGateway{
 preferences():Promise<Preferences>; savePreferences(patch:Partial<Preferences>):Promise<Preferences>;
 agenda():Promise<Day[]>; saveAgenda(days:Day[]):Promise<Day[]>;
 profile():Promise<Profile>; saveProfile(patch:Partial<Profile>):Promise<Profile>;
 notifications():Promise<Notification[]>; markRead(ids:string[]):Promise<void>;
 support(subject:string,message:string):Promise<{protocol:string}>;
}
let gateway:AccountGateway|undefined;
export function configureAccountGateway(value:AccountGateway){gateway=value;}
export function accountGateway(){if(!gateway)throw new Error('Serviço indisponível. Tente novamente.');return gateway;}
