import styled,{keyframes} from 'styled-components';
const spin=keyframes`to{transform:rotate(360deg)}`;
export const LoadingOverlay=styled.div`position:fixed;inset:0;background:#10233f66;z-index:100;display:grid;place-items:center;`;
export const Spinner=styled.div`width:44px;height:44px;border:4px solid #fff;border-top-color:#b88932;border-radius:50%;animation:${spin} .8s linear infinite;`;
