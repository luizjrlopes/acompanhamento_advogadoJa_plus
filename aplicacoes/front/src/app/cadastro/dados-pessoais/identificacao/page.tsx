 'use client';
import React from 'react';import {createGlobalStyle} from 'styled-components';
import AppHeader from '@/app/components/Headers/AppHeader';import {ScreenStyle} from '@/app/styles/identification';import {useScreen} from '@/app/hooks/useScreen';import Loading from '@/app/Loading';
const BlockStyle=createGlobalStyle` .aj-reg-block{border:1px solid var(--line);border-radius:12px;margin:0 0 12px;overflow:hidden}.aj-reg-block summary{cursor:pointer;padding:16px;color:var(--primary);font-weight:800}.aj-reg-block[open] summary{background:#eef2f6}.aj-reg-fields{padding:14px}.aj-reg-fields .field{margin-bottom:14px}.aj-reg-fields .field-grid{display:grid;grid-template-columns:1fr;gap:12px}@media(min-width:520px){.aj-reg-fields .field-grid{grid-template-columns:1fr 1fr}}`;
export default function Page(){const {draft,change,act,status,busy}=useScreen('identification');return <><ScreenStyle/><BlockStyle/><div className="auth-root screen-scroll"><AppHeader variant="routes" title="Dados pessoais"/><section className="registration"><div className="registration__shell"><div className="registration__intro"><h1>Dados pessoais</h1><p>Preencha seus dados para criar sua conta.</p></div><div className="progress" aria-label="Etapa 2 de 4"><span style={{width:'50%'}}/></div><form className="form-card" noValidate onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const invalid=form.querySelector<HTMLElement>(':invalid:not(fieldset)');if(invalid){const block=invalid.closest('details');if(block)block.open=true;form.reportValidity();return;}void act('continue',form);}}>
<details className="aj-reg-block" open={true}><summary>Identificação</summary><div className="aj-reg-fields">
<div className={"field"}>
<input id={"reg-name"} name={"name"} type={"text"} placeholder={" "} autoComplete={"given-name"} required={true} value={String(draft["name"] ?? "")} onChange={e => change("name",e.target.value)} />
<label htmlFor={"reg-name"}>{"Nome"}</label>
</div>
<div className={"field"}>
<input id={"reg-surname"} name={"surname"} type={"text"} placeholder={" "} autoComplete={"family-name"} required={true} value={String(draft["surname"] ?? "")} onChange={e => change("surname",e.target.value)} />
<label htmlFor={"reg-surname"}>{"Sobrenome"}</label>
</div>

<div className="field"><input id="reg-middleName" name="middleName" type="text" placeholder=" " value={String(draft.middleName??"")} onChange={e=>change("middleName",e.target.value)}/><label htmlFor="reg-middleName">Nome do meio (opcional)</label></div><div className="field"><input id="reg-socialName" name="socialName" type="text" placeholder=" " value={String(draft.socialName??"")} onChange={e=>change("socialName",e.target.value)}/><label htmlFor="reg-socialName">Nome social (opcional)</label></div><div className="field"><input id="reg-nationality" name="nationality" type="text" placeholder=" " value={String(draft.nationality??"")} onChange={e=>change("nationality",e.target.value)}/><label htmlFor="reg-nationality">Nacionalidade (opcional)</label></div><div className="field"><input id="reg-maritalStatus" name="maritalStatus" type="text" placeholder=" " value={String(draft.maritalStatus??"")} onChange={e=>change("maritalStatus",e.target.value)}/><label htmlFor="reg-maritalStatus">Estado civil (opcional)</label></div>
<div className={"field"}>
<input id={"reg-cpf"} name={"cpf"} type={"text"} placeholder={" "} inputMode={"numeric"} autoComplete={"off"} required={true} value={String(draft["cpf"] ?? "")} onChange={e => change("cpf",e.target.value)} />
<label htmlFor={"reg-cpf"}>{"CPF"}</label>
</div>
<div className={"field"}>
<input id={"reg-birthday"} name={"birthday"} type={"date"} placeholder={" "} autoComplete={"bday"} required={true} value={String(draft["birthday"] ?? "")} onChange={e => change("birthday",e.target.value)} />
<label htmlFor={"reg-birthday"}>{"Data de nascimento"}</label>
</div>
<div className={"select-field"}>
<label htmlFor={"reg-gender"}>{"Gênero"}</label>
<select id={"reg-gender"} name={"gender"} required={false} value={String(draft["gender"] ?? "")} onChange={e => change("gender",e.target.value)}>
<option value={""}>{"Selecionar"}</option>
<option value={"feminino"}>{"Feminino"}</option>
<option value={"masculino"}>{"Masculino"}</option>
<option value={"nao-informar"}>{"Prefiro não informar"}</option>
</select>
</div>
<label className={"upload-field"}>
<span >
<strong >{"Foto de perfil"}</strong>
<small >{"Opcional · JPG ou PNG"}</small>
</span>
<span className={"upload-button"}>{"Escolher foto"}</span>
<input id={"reg-photo"} type={"file"} accept={"image/jpeg,image/png"} disabled={true} title="Armazenamento de foto ainda não configurado" />
<em >Foto opcional indisponível nesta etapa</em>
</label>
</div></details>
<details className="aj-reg-block" open={undefined}><summary>Contato</summary><div className="aj-reg-fields">
<div className={"field"}>
<input id={"reg-email"} name={"email"} type={"email"} placeholder={" "} autoComplete={"email"} required={true} value={String(draft["email"] ?? "")} onChange={e => change("email",e.target.value)} />
<label htmlFor={"reg-email"}>{"E-mail"}</label>
</div>
<div className={"field"}>
<input id={"reg-phone"} name={"phoneE164"} type={"tel"} placeholder={" "} autoComplete={"tel"} inputMode={"tel"} required={true} value={String(draft["phoneE164"] ?? "")} onChange={e => change("phoneE164",e.target.value)} />
<label htmlFor={"reg-phone"}>{"Telefone com DDI"}</label>
</div>
</div></details>
<details className="aj-reg-block" open={undefined}><summary>Endereço</summary><div className="aj-reg-fields">
<div className={"field"}>
<input id={"reg-zip"} name={"zipCode"} type={"text"} placeholder={" "} autoComplete={"postal-code"} inputMode={"numeric"} required={draft.country==='BR'} value={String(draft["zipCode"] ?? "")} onChange={e => change("zipCode",e.target.value)} />
<label htmlFor={"reg-zip"}>{"CEP"}</label>
</div>
<div className={"field"}>
<input id={"reg-address"} name={"address"} type={"text"} placeholder={" "} autoComplete={"address-line1"} required={true} value={String(draft["address"] ?? "")} onChange={e => change("address",e.target.value)} />
<label htmlFor={"reg-address"}>{"Logradouro"}</label>
</div>
<div className={"field-grid"}>
<div className={"field"}>
<input id={"reg-number"} name={"addressNumber"} type={"text"} placeholder={" "} autoComplete={"address-line2"} required={true} value={String(draft["addressNumber"] ?? "")} onChange={e => change("addressNumber",e.target.value)} />
<label htmlFor={"reg-number"}>{"Número"}</label>
</div>
<div className={"field"}>
<input id={"reg-complement"} name={"complement"} type={"text"} placeholder={" "} value={String(draft["complement"] ?? "")} onChange={e => change("complement",e.target.value)} />
<label htmlFor={"reg-complement"}>{"Complemento"}</label>
</div>
</div>
<div className={"field-grid"}>
<div className={"field"}>
<input id={"reg-neighborhood"} name={"neighborhood"} type={"text"} placeholder={" "} required={draft.country==='BR'} value={String(draft["neighborhood"] ?? "")} onChange={e => change("neighborhood",e.target.value)} />
<label htmlFor={"reg-neighborhood"}>{"Bairro"}</label>
</div>
<div className={"field"}>
<input id={"reg-district"} name={"district"} type={"text"} placeholder={" "} value={String(draft["district"] ?? "")} onChange={e => change("district",e.target.value)} />
<label htmlFor={"reg-district"}>{"Distrito"}</label>
</div>
</div>
<div className={"field"}>
<input id={"reg-city"} name={"city"} type={"text"} placeholder={" "} autoComplete={"address-level2"} required={true} value={String(draft["city"] ?? "")} onChange={e => change("city",e.target.value)} />
<label htmlFor={"reg-city"}>{"Cidade"}</label>
</div>
<div className={"field-grid"}>
<div className={"select-field"}>
<label htmlFor={"reg-uf"}>{"UF"}</label>
{draft.country!=='BR'?<input id="reg-region" value={String(draft.uf??'')} onChange={e=>change('uf',e.target.value)} required/>:<select id={"reg-uf"} name={"uf"} autoComplete={"address-level1"} required={true} value={String(draft["uf"] ?? "")} onChange={e => change("uf",e.target.value)}>
<option value={""}>{"Selecionar"}</option>
<option >{"AC"}</option>
<option >{"AL"}</option>
<option >{"AP"}</option>
<option >{"AM"}</option>
<option >{"BA"}</option>
<option >{"CE"}</option>
<option >{"DF"}</option>
<option >{"ES"}</option>
<option >{"GO"}</option>
<option >{"MA"}</option>
<option >{"MT"}</option>
<option >{"MS"}</option>
<option >{"MG"}</option>
<option >{"PA"}</option>
<option >{"PB"}</option>
<option >{"PR"}</option>
<option >{"PE"}</option>
<option >{"PI"}</option>
<option >{"RJ"}</option>
<option >{"RN"}</option>
<option >{"RS"}</option>
<option >{"RO"}</option>
<option >{"RR"}</option>
<option >{"SC"}</option>
<option >{"SP"}</option>
<option >{"SE"}</option>
<option >{"TO"}</option>
</select>}
</div>
<div className={"select-field"}>
<label htmlFor={"reg-country"}>{"País"}</label>
<input id="reg-country" name="country" value={String(draft.country??"BR")} onChange={e=>change("country",e.target.value.toUpperCase())} required placeholder="BR (código do país)"/>
</div>
</div>
</div></details>
<details className="aj-reg-block" open={undefined}><summary>Acesso e segurança</summary><div className="aj-reg-fields">
<div className={"field"}>
<input id={"reg-password"} name={"password"} type={"password"} placeholder={" "} autoComplete={"new-password"} minLength={8} required={true} value={String(draft["password"] ?? "")} onChange={e => change("password",e.target.value)} />
<label htmlFor={"reg-password"}>{"Senha"}</label>
</div>
<div className={"field"}>
<input id={"reg-password-confirm"} name={"passwordConfirmation"} type={"password"} placeholder={" "} autoComplete={"new-password"} minLength={8} required={true} value={String(draft["passwordConfirmation"] ?? "")} onChange={e => change("passwordConfirmation",e.target.value)} />
<label htmlFor={"reg-password-confirm"}>{"Confirmar senha"}</label>
</div>
</div></details>
<div className="form-actions"><button type="button" className="secondary-action" onClick={()=>void act('back')} disabled={busy}>Voltar</button><button className="button" type="submit" disabled={busy}>Continuar</button></div><p className="form-status" aria-live="polite">{status}</p></form></div></section></div>{busy&&<Loading/>}</>}
