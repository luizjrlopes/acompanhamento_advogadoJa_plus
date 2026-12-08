import styled from 'styled-components';

export const Splash = styled.main`
  display: grid;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 28px;
  place-items: center;
  text-align: center;
  font-family: Arial, sans-serif;
  color: #fff;
  background: radial-gradient(circle at 50% 20%, #284e7d 0, var(--primary) 48%, #08172d 100%);

  .mark {
    display: grid;
    width: 76px;
    height: 76px;
    margin: auto;
    place-items: center;
    border-radius: 24px;
    background: #10233f;
    box-shadow: 0 10px 22px rgba(0, 0, 0, 0.18);
  }

  h1 {
    margin: 22px 0 0;
    font-size: clamp(30px, 8vw, 46px);
    line-height: 1;
    letter-spacing: -0.04em;
  }

  h1 span {
    color: #d6ac60;
    font-style: italic;
  }
`;
