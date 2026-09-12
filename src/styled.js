import styled from "styled-components";


export const Menu = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
`;

export const ButtonCardapio = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  

  gap: 15px; 
  padding: 20px;
  
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgb(255, 255, 255);
  transition: 0.2s;


  &:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 8px rgb(255, 255, 255);
  }

  font-size: 16px;
  font-weight: bold;
  color: #333;
`;

export const Linha = styled.li`
  display: flex;
  flex-direction: row;
  align-items: center; 
  justify-content: space-between; 
  
  gap: 15px; 
  padding: 12px;
  border-bottom: 1px solid #eee; 
  p {
    margin: 0;
    font-size: 16px;
  }

  
  button {
    background: transparent;
  border: none;
     width: 40px;
  height: 40px;
  border-radius: 50px;
   display: flex;
  align-items: center;
  justify-content: center;
  color: #fbf9f9; /* Cor cinza padrão */
  font-size: 18px;
  cursor: pointer;
   transition: all 0.2s ease-in-out;
 &:hover {
    background-color: #fee2e2; /* Fundo vermelho bem clarinho */
    color: #ef4444;           /* Ícone fica vermelho */
  }

     &:active {
    transform: scale(0.95);
  }
  }
`;

export const Imgtrash = styled.img`
  background: transparent;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50px;
   display: flex;
  align-items: center;
  justify-content: center;
  color: #fbf9f9; /* Cor cinza padrão */
  font-size: 18px;
  cursor: pointer;
   transition: all 0.2s ease-in-out;
 &:hover {
    background-color: #fee2e2; /* Fundo vermelho bem clarinho */
    color: #ef4444;           /* Ícone fica vermelho */
  }

     &:active {
    transform: scale(0.95);
  }
  
`

export const Image = styled.img`
  height: 60px; 
  width: 60px;
  object-fit: cover;
  border-radius: 8px;
`;

export const DivMenu = styled.div `
  display: flex;
  flex-direction: column;
  align-items: center;

  select{
    margin-bottom: 10px;
    width: auto;
    height: auto;
  }

  
`
