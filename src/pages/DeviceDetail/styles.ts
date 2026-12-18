import styled from "styled-components";

export const ProductLayout = styled.div`
  display: flex;
  flex-direction: row;
  align-items: start;
  gap: 40px;

  @media (max-width: 768px) {
    gap: 40px;
    flex-direction: column;
  }
`;

export const ProductImageBox = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  background: #fff;
  border-radius: 15px;
  border: 1px solid #f5f5f5;
`;

export const ProductImage = styled.img`
  width: 100%;
  min-width: 300px;
  max-width: 400px;
`;

export const ManualLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  box-sizing: border-box;
  background-color: #f5f5f5;
  border-radius: 7px;
  border: 1px solid #f5f5f5;

  color: #292929;
  font-size: 16px;
  font-family: "Gilroy", sans-serif;
  font-weight: bold;
  text-decoration: none;
  cursor: pointer;

  padding: 10px;
  gap: 10px;

  &:hover,
  &:focus-visible {
    outline: 2px solid #5db2c9;
    outline-offset: 3px;
  }
`;

export const FunctionsWrapper = styled.div`
  display: flex;
  flex-direction: column;

  width: 50%;
  gap: 10px;
  margin-top: 10px;

  @media (max-width: 1000px) {
    width: 100%;
  }
`;

export const Ul = styled.ul`
  display: flex;
  flex-direction: column;

  color: ${({ theme }) => theme.text};
  font-family: "Gilroy", sans-serif;
  font-size: 25px;
  gap: 5px;

  @media (max-width: 1024px) {
    font-size: 20px;
  }
`;

export const Lamp = styled.div`
  display: flex;
  flex-direction: column;

  width: 50%;
  gap: 15px;

  @media (max-width: 1000px) {
    width: 100%;
  }
`;

export const RelatedTitleWrapper = styled.div`
  margin: 35px 10px 0px;

  @media (max-width: 768px) {
    margin: 40px 10px 12px;
  }
`;
