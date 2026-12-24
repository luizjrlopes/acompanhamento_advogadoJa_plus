'use client';
import styled, {keyframes} from 'styled-components';

const rotate = keyframes`to { transform: rotate(360deg); }`;
const Screen = styled.main`
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 28px;
  background: radial-gradient(circle at 50% 20%, #284e7d 0%, #10233f 48%, #08172d 100%);
  color: #fff;
  font-family: Arial, sans-serif;
`;
const Identity = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
`;
const Symbol = styled.div`
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 24px;
  background: #10233f;
  box-shadow: 0 10px 22px #0000002e;
  img { width: 41px; height: 41px; object-fit: contain; }
`;
const Wordmark = styled.h1`
  position: relative;
  margin: 0;
  color: white;
  font-size: 31px;
  line-height: 1;
  letter-spacing: -1.24px;
  font-weight: 700;
  i { color: #d6ac60; }
`;
const Status = styled.span`
  position: absolute;
  left: calc(100% + 12px);
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
`;
const Spinner = styled.span`
  display: block;
  width: 20px;
  height: 20px;
  border: 2px solid #ffffff45;
  border-top-color: #d6ac60;
  border-radius: 50%;
  animation: ${rotate} 800ms linear infinite;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

export default function SplashScreen({onRetry}: {onRetry?: () => void}) {
  return <Screen><Identity>
    <Symbol><img src="/assets/asset_00.svg" alt="" /></Symbol>
    <Wordmark>AdvogadoJá<i>Plus</i>{!onRetry && <Status role="status" aria-label="Carregando">
      <Spinner aria-hidden="true" />
    </Status>}</Wordmark>
    {onRetry && <div role="alert"><p>Não foi possível verificar sua sessão.</p>
      <button type="button" onClick={onRetry}>Tentar novamente</button></div>}
  </Identity></Screen>;
}
