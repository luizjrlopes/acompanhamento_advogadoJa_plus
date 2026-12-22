export type Channel='WhatsApp'|'Ligação'|'E-mail';
export type ContactPeriod='Manhã'|'Tarde'|'Noite';
export type Preferences={channels:Channel[];time:string;periods?:ContactPeriod[];whatsappNumber?:string;contactEmail?:string;notifications:boolean;location:boolean;marketing:boolean};
export type Day={active:boolean;start:string;end:string};
export type Profile={name:string;email:string;phone:string;birthday?:string;reviewPending?:boolean};
export type Notification={id:string;title:string;message:string;read:boolean;createdAt:string;destination?:string};
export interface AccountGateway{
 preferences():Promise<Preferences>; savePreferences(patch:Partial<Preferences>):Promise<Preferences>;
 agenda():Promise<Day[]>; saveAgenda(days:Day[]):Promise<Day[]>;
 profile():Promise<Profile>; saveProfile(patch:{name:string;password:string}):Promise<Profile>;
 notifications():Promise<Notification[]>; markRead(ids:string[]):Promise<void>;
 support(subject:string,message:string):Promise<{protocol:string}>;
 updateBirthday(birthday:string,password:string):Promise<{birthday:string}>; requestEmail(email:string,password:string):Promise<{pending:boolean;expiresAt:string}>; confirmChangedEmail(token:string):Promise<{email:string}>;
 requestPhone(phone:string,password:string):Promise<{pending:boolean;expiresAt:string}>; confirmChangedPhone(code:string):Promise<{phone:string}>;
 deletionStatus():Promise<{id:string;eligibleAt:string;status:string;officeResolutionRequired:boolean}|null>; requestDeletion(password:string):Promise<{id:string;eligibleAt:string;status:string}>; cancelDeletion():Promise<void>;
}
let gateway:AccountGateway|undefined;
export function configureAccountGateway(value:AccountGateway){gateway=value;}
export function accountGateway(){if(!gateway)throw new Error('Serviço indisponível. Tente novamente.');return gateway;}
