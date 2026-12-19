// Contrato cliente proposto; conectar ao transporte comercial na integração.
export type SocialResult = {kind:'authenticated';destination:string}|{kind:'registration_required';email:string}|{kind:'link_required';email:string}|{kind:'unconfirmed';email:string}|{kind:'cancelled'};
export type LoginResult = {kind:'authenticated';destination:string}|{kind:'unconfirmed';email:string}|{kind:'invalid'};
export interface IdentityGateway {
 login(email:string,password:string):Promise<LoginResult>;
 social(provider:'google'|'apple'):Promise<SocialResult>;
 linkSocial():Promise<void>;
 completeSocial(data:Readonly<Record<string,string>>,password:string,photo:File|null):Promise<{confirmationQueued:boolean;emailVerified:boolean}>;
 resendConfirmation(email:string,password:string):Promise<void>;
 recoverPassword(email:string):Promise<void>;
 resetPassword(token:string,password:string):Promise<void>;
 register(data:Readonly<Record<string,string>>,password:string,photo:File|null):Promise<{confirmationQueued:boolean}>;
}
let gateway:IdentityGateway|undefined;
export function configureIdentityGateway(value:IdentityGateway){gateway=value;}
export class IdentityUnavailable extends Error {constructor(){super('Serviço de identidade ainda não conectado.');}}
export function identityGateway():IdentityGateway {if(!gateway)throw new IdentityUnavailable();return gateway;}
