import styled, { createGlobalStyle } from 'styled-components';

export const estiloGlobal = createGlobalStyle`
* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
  font-family: Roboto, sans-serif;
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
  -webkit-appearance: none;
  }

body {
  background-color: #e4e4e4ff;
}
`;// sei que nao é legal por o webkit outer spin aqui no global.
// só fiz pela atividade!

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
`;
