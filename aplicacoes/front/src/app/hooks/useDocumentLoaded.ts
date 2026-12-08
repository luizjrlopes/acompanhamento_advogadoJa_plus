import {useEffect,useState} from 'react';export function useDocumentLoaded(){const [loaded,setLoaded]=useState(false);useEffect(()=>setLoaded(true),[]);return loaded;}
