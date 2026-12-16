import { Breadcrumbs } from "@mui/material";
import { Link } from "react-router-dom";
import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.body};
    margin: 0;
    padding: 0;
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  padding: 40px 50px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const Title = styled.h1`
  color: ${({ theme }) => theme.text};
  font-family: "Gilroy", sans-serif;
  font-weight: bold;
  font-size: 70px;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 45px;
  }

  @media (max-width: 425px) {
    font-size: 35px;
  }
`;

export const Subtitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 30px;
  font-family: "Gilroy", sans-serif;
  margin: 0;
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.text};
  font-size: 25px;
  font-family: "Gilroy", sans-serif;

  @media (max-width: 1024px) {
    font-size: 20px;
  }
`;

export const AccentDot = styled.span`
  color: #5db2c9;
  font-family: initial;

  @media (min-width: 768px) {
    font-size: 70px;
  }
`;

export const TopSection = styled.div`
  width: 100%;
  padding: 0 10px;
  box-sizing: border-box;
`;

export const BreadcrumbsStyled = styled(Breadcrumbs)`
  .MuiBreadcrumbs-separator {
    color: #5db2c9;
  }
`;

export const BreadcrumbLink = styled(Link)`
  color: #a3a3a3;
  font-size: 20px;
  font-family: "Gilroy", sans-serif;
  font-weight: bold;
  text-decoration: none;

  position: relative;

  @media (max-width: 425px) {
    font-size: 18px;
  }

  &::after {
    content: "";
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -3px;
    left: 0;
    background: #5db2c9;
    transition: width 0.2s ease;
  }

  &:hover::after {
    width: 100%;
  }
`;

export const TitleRow = styled.div`
  display: flex;
  flex-direction: row;
  margin: 0 0 30px;

  @media (min-width: 768px) {
    align-items: center;
  }
`;

export const BackButtonWrapper = styled.button`
  background-color: transparent;
  color: ${({ theme }) => theme.text};
  border: none;
  cursor: pointer;

  &:active {
    transform: scale(0.95);
  }

  &:hover {
    color: #5db2c9;
  }
`;

export const DeviceGrid = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;

  width: 100%;
  margin: 20px auto 0;
  box-sizing: border-box;
  gap: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    margin: 0;
  }
`;

export const DeviceImageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

export const DeviceName = styled.span`
  color: #292929;
  font-size: 22px;
  font-family: "Gilroy", sans-serif;
`;

export const DeviceCardFooter = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  width: 100%;
  background: #f5f5f5;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
`;

export const DeviceCard = styled.button`
  background-color: #fff;
  border-radius: 16px;
  border: 3px solid #f5f5f5;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  min-width: 200px;

  box-sizing: border-box;
  flex: 0 1 calc(50% - 10px);

  padding: 0;
  font: inherit;
  text-align: inherit;

  &:hover,
  &:focus-visible {
    outline: 2px solid #5db2c9;
    outline-offset: 3px;

    ${DeviceName} {
      color: #5db2c9;
    }

    ${DeviceCardFooter} {
      color: #5db2c9;
    }
  }

  @media (max-width: 700px) {
    flex: 0 0 100%;
  }
`;

export const ModelsWrapper = styled.div`
  margin: 15px 0 5px;
`;

export const DeviceImage = styled.img`
  width: 100%;
  max-width: 300px;
`;

export const DeviceNameWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 0;
  height: 40px;
  width: 80%;
`;

export const DetailButton = styled.button`
  background-color: #f5f5f5;
  border: 0;
  cursor: pointer;
`;
