import type {ReactNode} from 'react';import type {Metadata} from 'next';import Providers from './components/Providers';import StyleRegistry from './components/StyleRegistry';
export const metadata:Metadata={title:'AdvogadoJá Plus'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="pt-BR"><body><StyleRegistry><Providers>{children}</Providers></StyleRegistry></body></html>;}
