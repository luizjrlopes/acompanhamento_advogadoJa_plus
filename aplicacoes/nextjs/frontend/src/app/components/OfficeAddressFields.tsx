'use client';
import type {OfficeAddress} from '../auth/comercial';
import {Field,Input,Select} from '../styles/forms';
export const emptyOfficeAddress:OfficeAddress={street:'',number:'',zip:'',neighborhood:'',district:'',city:'',uf:''};
const states='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
export default function OfficeAddressFields({value,onChange,required}:{value:OfficeAddress;onChange:(value:OfficeAddress)=>void;required:boolean}){
 const set=(key:keyof OfficeAddress,next:string)=>onChange({...value,[key]:next});
 return <><Field>Endereço de atendimento<Input required={required} value={value.street} onChange={e=>set('street',e.target.value)}/></Field><Field>Número<Input required={required} value={value.number} onChange={e=>set('number',e.target.value)}/></Field><Field>CEP<Input required={required} inputMode="numeric" maxLength={9} value={value.zip} onChange={e=>set('zip',e.target.value)}/></Field><Field>Bairro<Input required={required} value={value.neighborhood} onChange={e=>set('neighborhood',e.target.value)}/></Field><Field>Complemento<Input value={value.district} onChange={e=>set('district',e.target.value)}/></Field><Field>Cidade<Input required={required} value={value.city} onChange={e=>set('city',e.target.value)}/></Field><Field>UF<Select required={required} value={value.uf} onChange={e=>set('uf',e.target.value)}><option value="">Selecione</option>{states.map(x=><option key={x}>{x}</option>)}</Select></Field></>;
}
