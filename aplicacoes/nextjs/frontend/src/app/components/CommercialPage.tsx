import type {ReactNode} from 'react';
import MainContainer,{type MainVariant} from './layouts/MainContainer';
/** @deprecated Compatibilidade externa não comprovada. Nenhuma tela local consome este adaptador; novos fluxos usam MainContainer. */
export default function CommercialPage({title,children,variant='form'}:{title:string;area?:string;children:ReactNode;variant?:MainVariant}){return <MainContainer title={title} variant={variant}>{children}</MainContainer>}
