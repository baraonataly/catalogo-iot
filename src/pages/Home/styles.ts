import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  box-sizing: border-box;

  width: 100%;
  padding: 40px 50px;
  gap: 50px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const PageTitleWrapper = styled.div`
  display: flex;
  justify-content: center;
  text-align: center;
`;

export const CategoryList = styled.div`
  display: grid;
  flex-direction: row;
  justify-content: center;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 5rem;

  @media (min-width: 500px) and (max-width: 768px) {
    padding: 0 6rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const CategoryCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;

  background: linear-gradient(#fff, #e7e7e7);
  padding: 10px 00px;
  border-radius: 15px;
`;

export const CategoryName = styled.span`
  color: #292929;
  font-size: 25px;
  font-family: "Gilroy", sans-serif;
`;
