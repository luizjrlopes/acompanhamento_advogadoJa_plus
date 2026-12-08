'use client';
import {LoadingOverlay,Spinner} from './styles/loading';
export default function Loading(){return <LoadingOverlay role="status" aria-label="Carregando"><Spinner/></LoadingOverlay>}
