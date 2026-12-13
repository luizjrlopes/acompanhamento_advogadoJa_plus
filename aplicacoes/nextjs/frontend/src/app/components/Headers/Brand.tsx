'use client';
import styled from 'styled-components';
const BrandRow = styled.span`display:inline-flex;align-items:center;gap:9px;min-width:0;`;
const Symbol = styled.img`width:28px;height:28px;flex-shrink:0;object-fit:contain;`;
const Name = styled.span`display:inline-flex;align-items:center;gap:2px;flex-wrap:wrap;font-weight:800;font-size:16px;color:#fff;`;
const Plus = styled.span`display:inline-block;transform:matrix(0.961262,-0.275637,0.275637,0.961262,0,-4);color:#d9b65b;font-size:10px;font-weight:800;`;
export default function Brand(){return <BrandRow><Symbol src="/assets/asset_00.svg" alt=""/><Name>AdvogadoJá<Plus>Plus</Plus></Name></BrandRow>;}
