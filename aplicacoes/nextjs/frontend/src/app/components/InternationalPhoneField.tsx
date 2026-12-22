'use client';

import {useState} from 'react';
import styled from 'styled-components';
import PhoneInput from 'react-phone-number-input/input';
import {getCountries,getCountryCallingCode,parsePhoneNumber,type Country} from 'react-phone-number-input';

const Row=styled.div`display:flex;align-items:stretch;min-width:0;min-height:43px;overflow:hidden;border:1px solid #c2d0e0;border-radius:10px;background:#fff;:focus-within{outline:2px solid #4389db;outline-offset:1px;}select{flex:none;width:126px;min-width:0;padding:8px 5px 8px 9px;border:0;border-right:1px solid #dbe4ef;background:#f5f8fc;color:var(--navy);font:inherit;font-size:13px;}input{flex:1;min-width:0;min-height:41px;padding:9px 11px;border:0;outline:0;background:#fff;color:var(--navy);font:inherit;font-size:13px;}@media(max-width:380px){select{width:105px;}}`;

const countries=getCountries();

export default function InternationalPhoneField({value,onChange,ariaLabel='Número de telefone'}:{value:string;onChange:(value:string)=>void;ariaLabel?:string}){
  const [country,setCountry]=useState<Country>(()=>parsePhoneNumber(value)?.country||'BR');
  return <Row>
    <select aria-label="País e DDI do telefone" value={country} onChange={event=>{setCountry(event.target.value as Country);onChange('');}}>
      {countries.map(code=><option key={code} value={code}>{code} +{getCountryCallingCode(code)}</option>)}
    </select>
    <PhoneInput key={country} country={country} value={value||undefined} onChange={number=>onChange(number||'')} type="tel" autoComplete="tel-national" aria-label={ariaLabel}/>
  </Row>;
}
