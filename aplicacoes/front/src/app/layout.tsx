import type {Metadata} from 'next';import StyledRegistry from './lib/StyledRegistry';import Providers from './components/Providers';
export const metadata:Metadata={title:'AdvogadoJá Plus',description:'AdvogadoJá Plus'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><StyledRegistry><Providers>{children}</Providers></StyledRegistry></body></html>}
