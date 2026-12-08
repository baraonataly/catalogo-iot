import { Breadcrumbs } from "@mui/material";
import { Link } from "react-router-dom";
import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.body};
  }
`;

export const Title = styled.h1`
  color: ${({ theme }) => theme.text};
  font-family: "Gilroy", bold, sans-serif;
  font-size: 75px;
  margin: 0;

  @media (max-width: 980px) {
    font-size: 55px;
  }

  @media (max-width: 375px) {
    font-size: 40px;
  }
`;

export const Subtitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 50px;
  font-family: "Gilroy", sans-serif;
  margin-bottom: 0%;

  @media (max-width: 768px) {
    font-size: 40px;
  }
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.text};
  font-size: 30px;
  font-family: "Gilroy", sans-serif;

  @media (max-width: 1024px) {
    font-size: 25px;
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
  padding: 10dvw;
  padding-top: 3%;
  padding-block-end: 0%;

  @media (max-width: 440px) {
    padding: 2dvw;
    width: 90dvw;
  }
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
  align-items: center;
  gap: 20px;

  @media (min-width: 768px) {
    align-items: center;
  }
`;

export const BackButtonWrapper = styled.button`
  cursor: pointer;
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};

  &:active {
    transform: scale(0.95);
  }

  &:hover {
    color: #5db2c9;
  }
`;

export const DeviceGrid = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`;

export const DeviceCard = styled.div`
  background: #fff;
  border-radius: 16px;
  border: 3px solid #f5f5f5;
  margin: 4%;
  width: 50dvw;
  max-width: 580px;
  min-width: 400px;

  @media (max-width: 425px) {
    min-width: 300px;
  }

  @media (min-width: 1412px) and (max-width: 1660px) {
    width: 35dvw;
  }

  @media (min-width: 2330px) {
    max-width: 540px;
  }
`;

export const DeviceImageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

export const DeviceImage = styled.img`
  margin: 15px;

  @media (max-width: 440px) {
    max-width: 400px;
  }
`;

export const DeviceCardFooter = styled.div`
  background: #f5f5f5;
  display: flex;
  align-items: center;
  border-radius: 8px;
  min-width: 20px;
  min-height: 50px;
`;

export const DeviceNameWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 70px;
  width: 85%;
`;

export const DeviceName = styled.span`
  color: #292929;
  font-size: 25px;
  margin-left: 70px;
  font-family: "Gilroy", sans-serif;
`;

export const DetailButton = styled.button`
  background-color: #f5f5f5;
  border: 0;
  cursor: pointer;
`;
