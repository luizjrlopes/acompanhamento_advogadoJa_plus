'use client';import {useEffect,useState} from 'react';export default function useDocumentLoaded(){const [loaded,setLoaded]=useState(false);useEffect(()=>{setLoaded(true);},[]);return loaded;}
