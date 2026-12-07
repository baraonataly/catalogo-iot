import styled from "styled-components";

export const ProductHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;

  margin-top: 1.5%;
  margin-bottom: 5%;
`;

export const ProductLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }

  @media (min-width: 1000px) {
    gap: 4%;
  }
`;

export const ProductImageBox = styled.div`
  background: #fff;
  max-height: 490px;
  min-height: 230px;
  height: 60dvh;

  max-width: 400px;
  min-width: 300px;

  border-radius: 15px;
  border: 3px solid #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 425px) {
    width: 90dvw;
    height: 50dvh;
    max-width: 300px;
  }
`;

export const ProductImage = styled.img`
  min-width: 280px;

  @media (max-width: 425px) {
    min-width: 230px;
  }
`;

export const ManualButton = styled.button`
  background: #fff;
  width: 410px;
  border-radius: 7px;
  border: 3px solid #f5f5f5;

  margin-top: 10%;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 425px) {
    max-width: 310px;
  }
`;

export const ManualLink = styled.a`
  width: 145px;
  color: #292929;
  font-size: 16px;
  font-family: "Gilroy", sans-serif;
  font-weight: bold;
  text-decoration: none;
  cursor: pointer;

  display: flex;
  align-items: center;
`;

export const DownloadIcon = styled.img`
  margin: 5%;
`;

export const FunctionsWrapper = styled.div`
  margin-top: -45px;

  @media (max-width: 1000px) {
    margin-top: 0px;
  }
`;

export const RelatedTitleWrapper = styled.div`
  margin-left: 10dvw;
  width: 85dvw;

  @media (max-width: 425px) {
    margin-top: -10%;
  }
`;
