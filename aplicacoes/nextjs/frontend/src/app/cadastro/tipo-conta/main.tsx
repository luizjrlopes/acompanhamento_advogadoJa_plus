'use client';
import {useRouter} from 'next/navigation';
import styled from 'styled-components';
import PublicPage, {EntryIntro} from '@/app/components/PublicPage';
import {Button, Card, Form, Secondary} from '@/app/styles/forms';
import {useRegistrationDraft} from '@/app/store/RegistrationDraft';

const options = [
  ['Cliente', 'Quero encontrar e entrar em contato com profissionais.'],
  ['Advogado', 'Quero criar meu perfil profissional e receber solicitações.'],
] as const;

const Choices = styled.fieldset`
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  legend { padding: 0; margin-bottom: 10px; font-size: 14px; font-weight: 700; }
`;
const Option = styled.label`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 10px;
  align-items: center;
  border: 1px solid #dbe2eb;
  border-radius: 12px;
  padding: 14px;
  cursor: pointer;
  & + & { margin-top: 8px; }
  &:has(input:checked) { border-color: #10233f; background: #eef2f6; }
  input { accent-color: #10233f; }
  small { display: block; margin-top: 4px; color: #667085; line-height: 1.45; }
`;
const Actions = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 10px;
`;

export default function Main() {
  const router = useRouter();
  const {draft, save} = useRegistrationDraft();
  return (
    <PublicPage compact title="Criar conta">
      <Card>
        <EntryIntro><h2>Como você vai usar o AdvogadoJá?</h2></EntryIntro>
        <Form onSubmit={event => {
          event.preventDefault();
          router.push(draft.editing === 'true' ? '/cadastro/revisao' : '/cadastro/dados-pessoais/identificacao');
        }}>
          <Choices>
            <legend>Tipo de conta</legend>
            {options.map(([type, description]) => (
              <Option key={type}>
                <input type="radio" name="accountType" required checked={draft.accountType === type} onChange={() => save({accountType: type})} />
                <span><strong>{type}</strong><small>{description}</small></span>
              </Option>
            ))}
          </Choices>
          <Actions>
            <Secondary type="button" onClick={() => router.push('/entrar')}>Voltar</Secondary>
            <Button disabled={!draft.accountType}>Continuar</Button>
          </Actions>
        </Form>
      </Card>
    </PublicPage>
  );
}
