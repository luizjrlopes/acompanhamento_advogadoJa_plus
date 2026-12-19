'use client';
import {Button,Field,Input,Form} from '../../styles/forms';
import {legalAreas} from '../../lib/legalAreas';
import type {LawyerFlow} from '../../hooks/useLawyerOnboarding';
export default function LawyerProfessionalStep({flow}:{flow:LawyerFlow}){return <><h2>Dados profissionais</h2><Form onSubmit={e=>{e.preventDefault();flow.submitProfessional()}}><Field>Número da OAB<Input required maxLength={20} value={flow.number} onChange={e=>flow.setNumber(e.target.value)}/></Field><Field>UF<Input required pattern="[A-Z]{2}" maxLength={2} value={flow.uf} onChange={e=>flow.setUf(e.target.value.toUpperCase())}/></Field>{legalAreas.map(area=><label key={area}><input type="checkbox" checked={flow.selected.includes(area)} onChange={e=>flow.setSelected(old=>e.target.checked?[...old,area]:old.filter(v=>v!==area))}/> {area}</label>)}<Button disabled={flow.busy||!flow.selected.length}>Enviar para análise</Button></Form></>}
