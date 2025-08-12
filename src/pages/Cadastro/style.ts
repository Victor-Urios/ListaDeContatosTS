import styled from 'styled-components';

export const Container = styled.main`
  background-color: #f5f7fa;
`;

export const FormCard = styled.form`
  background-color: #fff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 350px;
`;

export const subTitle = styled.h2`
  text-align: center;
  margin-bottom: 16px;
`;

export const Label = styled.label`
  font-weight: 600;
`;

export const Input = styled.input`
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

export const Buttons = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
`;

export const Button = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;

  &:first-child {
    background-color: #0a66c2;
    color: white;
  }

  &:last-child {
    background-color: #ccc;
    color: #333;
  }
`;
