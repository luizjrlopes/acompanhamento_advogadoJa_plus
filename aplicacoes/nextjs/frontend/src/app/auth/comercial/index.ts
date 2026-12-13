import type {Channel} from '../conta';
export type Role='cliente'|'advogado'|'estudante';
export type PlanId='cliente-essencial'|'advogado-essencial'|'advogado-plus'|'sociedade'|'sociedade-plus'|'estudante';
export type Subscription={id:string;plan:PlanId;status:'pendente'|'ativo'|'vencido'|'cancelado';until:string|null;renew?:boolean};
export type Professional={id:string;name:string;oab:string;areas:string[];online:boolean;distanceKm:number;types:string[];bio?:string};
export type RequestStatus='pendente'|'aceita'|'recusada'|'cancelada'|'encerrada'|'expirada';
export type Request={id:string;name:string;area:string;type:'Prioritário'|'Consultoria';status:RequestStatus;deadline:string;description:string;channels:Channel[];rating?:{score:number;comment:string};released?:Partial<Record<Channel,string>>};
export type Course={id:string;name:string;description:string;modules:string[];progress:number;accessible:boolean};
export type Office={id:string;name:string;modality:string;members:{id:string;name:string;role:string}[];distribution:string};
export interface CommercialGateway{
 professionals(filter:{radius:number;areas:string[];type:string;online:boolean}):Promise<Professional[]>;
 professional(id:string):Promise<Professional>;
 requests(role:Role):Promise<Request[]>; request(id:string):Promise<Request>;
 createRequest(input:{lawyerId:string;area:string;type:'Prioritário'|'Consultoria';description:string;channels:Channel[]}):Promise<Request>;
 changeRequest(id:string,action:'accept'|'refuse'|'cancel'|'close',input:{channels?:Channel[];reason?:string}):Promise<Request>;
 availability():Promise<{online:boolean;priority:boolean;consultation:boolean}>; saveAvailability(patch:Partial<{online:boolean;priority:boolean;consultation:boolean}>):Promise<void>;
 subscriptions():Promise<Subscription[]>; checkout(plan:PlanId,method:'cartao'|'pix'):Promise<{id:string;url?:string}>;
 courses():Promise<Course[]>; course(id:string):Promise<Course>; accessCourse(id:string):Promise<{url:string}>;
 office():Promise<Office|null>; invite(input:{email:string;oab:string;uf:string}):Promise<void>;
}
let gateway:CommercialGateway|undefined;
export function configureCommercialGateway(value:CommercialGateway){gateway=value;}
export function commercialGateway(){if(!gateway)throw new Error('Serviço indisponível. Tente novamente.');return gateway;}
