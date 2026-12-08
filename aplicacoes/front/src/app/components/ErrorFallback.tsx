'use client';
import type {FallbackProps} from 'react-error-boundary';
export default function ErrorFallback({resetErrorBoundary}:FallbackProps){return <main role="alert"><h1>Algo deu errado</h1><button onClick={resetErrorBoundary}>Tentar novamente</button></main>}
