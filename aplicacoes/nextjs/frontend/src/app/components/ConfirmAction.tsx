'use client';
import {useState} from 'react';
import {Button,Secondary,Row} from '../styles/forms';

export default function ConfirmAction({label,question,onConfirm,disabled=false}:{label:string;question:string;onConfirm:()=>void;disabled?:boolean}){
 const [open,setOpen]=useState(false);
 return <div>{open?<><p role="status">{question}</p><Row><Button type="button" disabled={disabled} onClick={()=>{setOpen(false);onConfirm();}}>Confirmar</Button><Secondary type="button" onClick={()=>setOpen(false)}>Voltar</Secondary></Row></>:<Secondary type="button" disabled={disabled} onClick={()=>setOpen(true)}>{label}</Secondary>}</div>;
}
