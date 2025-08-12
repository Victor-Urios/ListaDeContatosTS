import styled from 'styled-components';

export const Card = styled.div`
  background-color: #fff;
  padding: 30px;
  border-radius: 16px;
  box-shadow:
    0 4px 12px rgba(50, 50, 50, 0.15),
    0 2px 4px rgba(0, 0, 0, 0.10);
  max-width: 400px;
  margin: 40px auto;
`;

export const subTitle = styled.h2`
  margin-bottom: 20px;
  color: #000000ff;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Label = styled.label`
  display: flex;
  flex-direction: column;
  font-weight: 600;
  color: #272727ff;
  font-size: 14px;
`;

export const Inputs = styled.input`
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #c1c1c1;
  font-size: 14px;
  transition:border-color 0,3s ease;


  &:focus {
    border-color: #5298a5;
    outline: none;
  }
`;

export const Buttons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 10px;
`;

export const Button = styled.button`
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: background-color 0.3 ease;

  &:first-child {
    background-color: #004ab8ff;
    color: white;

    &:hover {
      background-color: #0368ffff;
    }
  }

  &:last-child {
    background-color: #c80000ff;
    color: #ffffffff;

    &:hover {
      background-color: #ff0000ff;
    }
  }
`;
