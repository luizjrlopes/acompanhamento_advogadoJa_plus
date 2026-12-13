'use client';
import type {FallbackProps} from 'react-error-boundary';export default function ErrorFallback({resetErrorBoundary}:FallbackProps){return <div role="alert"><p>Não foi possível carregar esta tela.</p><button onClick={resetErrorBoundary}>Tentar novamente</button></div>;}
