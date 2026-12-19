'use client';
import {useContext,useState} from 'react';
import Context from '../store/Context';
import type {Office,OfficeAddress} from '../auth/comercial';
import {extendedCommercial} from '../auth/comercial/extended';
import {useAsyncAction} from '../hooks/useAsyncAction';
import OfficeAddressFields,{emptyOfficeAddress} from './OfficeAddressFields';
import {Form,Field,Input,Select,Button,Notice} from '../styles/forms';
export default function OfficeDataForm({office,onSaved}:{office:Office;onSaved:()=>void}){
 const session=useContext(Context),actor=office.members.find(m=>m.id===session.user?.id);
 const [name,setName]=useState(office.name),[modality,setModality]=useState(office.modality),[cnpj,setCnpj]=useState(office.cnpj||''),[distribution,setDistribution]=useState(office.distribution);
 const [address,setAddress]=useState<OfficeAddress>(office.address||emptyOfficeAddress),[password,setPassword]=useState('');
 const action=useAsyncAction();
 if(!actor||!['Proprietário','Administrador'].includes(actor.role))return null;
 const identity=actor.role==='Proprietário'&&(name!==office.name||modality!==office.modality||cnpj!==office.cnpj);
 const addressChanged=JSON.stringify(address)!==JSON.stringify(office.address||emptyOfficeAddress);
 const dirty=identity||addressChanged||distribution!==office.distribution;
 return <Form onSubmit={e=>{e.preventDefault();void action.run(async()=>{const patch:{name?:string;modality?:string;cnpj?:string;distribution?:string;address?:OfficeAddress|null;password?:string}={};if(actor.role==='Proprietário'){if(name!==office.name)patch.name=name.trim();if(modality!==office.modality)patch.modality=modality;if(cnpj!==office.cnpj)patch.cnpj=cnpj;}if(addressChanged)patch.address=address;if(distribution!==office.distribution)patch.distribution=distribution;if(identity)patch.password=password;await extendedCommercial.updateOffice(patch);setPassword('');onSaved();});}}>
 <h3>Dados do escritório</h3>{actor.role==='Proprietário'&&<><Field>Nome<Input required maxLength={200} value={name} onChange={e=>setName(e.target.value)}/></Field><Field>Modalidade<Select value={modality} onChange={e=>setModality(e.target.value)}><option>Digital</option><option>Físico</option></Select></Field><Field>CNPJ opcional<Input inputMode="numeric" value={cnpj} onChange={e=>setCnpj(e.target.value)}/></Field>{cnpj&&<p>{office.cnpjVerified?'CNPJ verificado.':'Verificação cadastral do CNPJ pendente de homologação.'}</p>}</>}
 <h4>Endereço de atendimento</h4><OfficeAddressFields value={address} onChange={setAddress} required={modality==='Físico'}/>
 <Field>Distribuição<Select value={distribution} onChange={e=>setDistribution(e.target.value)}>{['Manual','Especialidade','Disponibilidade','Rodízio'].map(x=><option key={x}>{x}</option>)}</Select></Field>
 {identity&&<Field>Senha atual<Input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></Field>}
 <Button disabled={!dirty||action.busy||(identity&&!password)}>Salvar alterações</Button>{action.error&&<Notice>{action.error}</Notice>}
 </Form>;
}
