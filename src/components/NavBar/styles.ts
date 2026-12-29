import Switch from "@mui/material/Switch";
import { styled } from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  width: 100%;
  margin-top: 15px;
  padding: 0 15px;

  @media (max-width: 768px) {
    padding: 0;
  }
`;

export const ContentWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    gap: 8px;
    justify-content: center;
  }
`;

export const LogoImage = styled.img`
  width: 100%;
  max-width: 250px;
`;

export const LogoWrapper = styled.div`
  width: 30%;
  display: flex;
  justify-content: center;
  margin-left: 30px;

  @media (max-width: 768px) {
    width: 40%;
    margin-left: 16px;
  }
`;

export const SocialBar = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  align-items: baseline;
  width: 35%;

  @media (max-width: 768px) {
    width: 50%;
    gap: 5px;
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  gap: 18px;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;

export const IconLink = styled.a`
  color: ${({ theme }) => theme.text};

  &:hover {
    color: #5db2c9;
  }
`;

export const ThemeSwitch = styled(Switch)`
  && {
    width: 42px;
    height: 26px;
    padding: 0;

    .MuiSwitch-switchBase {
      padding: 2px;
      transition-duration: 300ms;

      &.Mui-checked {
        transform: translateX(16px);
        color: #fff;

        & + .MuiSwitch-track {
          background-color: #65c466;
          opacity: 1;
        }
      }
    }

    .MuiSwitch-thumb {
      width: 22px;
      height: 22px;
    }

    .MuiSwitch-track {
      border-radius: 13px;
      background-color: #e9e9ea;
      opacity: 1;
    }
  }
`;
