import styled from "styled-components";

export const PageTitleWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 6%;

  @media (max-width: 767px) {
    margin-left: 5%;
  }
`;

export const CategoryList = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 1023px) {
    flex-direction: column;
  }
`;

export const CategoryCard = styled.div`
  background: linear-gradient(#fff, #e7e7e7);
  height: 45dvh;
  width: 85dvw;

  max-height: 370px;
  max-width: 400px;

  border-radius: 15px;
  margin: 3%;

  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  cursor: pointer;
  position: relative;
`;

export const CategoryImage = styled.img`
  max-width: 250px;
`;

export const CategoryName = styled.span`
  color: #292929;
  font-size: 25px;
  text-decoration: none;
  font-family: "Gilroy", sans-serif;

  position: absolute;
  bottom: 10px;
`;
