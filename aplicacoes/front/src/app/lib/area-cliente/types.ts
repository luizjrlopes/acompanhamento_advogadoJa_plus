export interface Professional {id:string; initials:string; name:string; oab:string; areasCsv:string; areaLabels:string; type:string; status:string; statusLabel:string; km:string; distance:string; x:string; y:string}
export type RequestStatus = 'pending'|'accepted'|'declined'|'cancelled'|'closed'|'reviewed';
export interface Review {overall:string; clarity:string; response:string; comment:string}
export interface ClientRequest {id:string; professional:Professional; area:string; summary:string; description:string; status:RequestStatus; reviewed:boolean; review:Review|null; closeReasons?:string[]; closeNote?:string}
export interface Profile {name:string;email:string;phone:string;city:string;uf:string}
export interface ContactPreferences {whatsapp:boolean;phone:boolean;email:boolean;bestTime:string}
export interface ConsentPreferences {notifications:boolean;location:boolean}
export interface Notification {id:string;title:string;description:string;type:string;date:string;read:boolean;target:string;requestId:string|null}
export interface Ticket {id:string;subject:string;message:string;status:string;date:string;reply:string}
export interface ClientArea {profile:Profile;professionals:Professional[];requests:ClientRequest[];notifications:Notification[];contactPreferences:ContactPreferences;consentPreferences:ConsentPreferences;tickets:Ticket[];accountDeletionRequested:boolean;plano:number}
export type ClientAction = 'request_send'|'request_cancel'|'confirm_close'|'submit_review'|'mark_read'|'open_notification'|'save_profile'|'confirm_delete'|'save_contacts'|'save_consents'|'create_ticket';
export interface ActionResult {area:ClientArea;requestId:string|null;message:string}
export const statusLabels:Record<RequestStatus,string>={pending:'Pendente',accepted:'Aceita',declined:'Recusada',cancelled:'Cancelada',closed:'Encerrada',reviewed:'Avaliada'};
