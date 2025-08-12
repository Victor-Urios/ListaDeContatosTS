import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Main = styled.main`
  background-color: #ffffff;
  padding: 40px;
  border-radius: 15px;
  border: 1px solid #dee2e6;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.05);
`;

export const Header = styled.header`
  display: flex;
  gap: 30px;
  align-items: center;
  justify-content: space-between;
`;

export const AdcMais = styled(Link)`
  background-color: #00de7aff;
  text-decoration: none;
  color: #000;
  padding: 8px 16px;
  border-radius: 8px;
  height: 100%;
  font-weight: 600;
  transition: background-color 0.3s ease;
  &:hover {
  background-color: #00ff8cff;
  }
`;
