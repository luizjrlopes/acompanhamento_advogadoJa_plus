'use client';
import {ThemeProvider} from 'styled-components';import {ErrorBoundary} from 'react-error-boundary';import StoreProvider from '../store/Provider';import {theme} from '../styles/theme';import {GlobalStyle} from '../styles/global';import ErrorFallback from './ErrorFallback';
export default function Providers({children}:{children:React.ReactNode}){return <ThemeProvider theme={theme}><ErrorBoundary FallbackComponent={ErrorFallback}><StoreProvider><GlobalStyle/>{children}</StoreProvider></ErrorBoundary></ThemeProvider>}
