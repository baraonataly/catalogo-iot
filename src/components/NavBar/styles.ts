import Switch from "@mui/material/Switch";
import { styled } from "styled-components";

export const Container = styled.div`
  display: flex;
  width: 100%;
  margin-top: 15px;
`;

export const ContentWrapper = styled.div`
  width: 100%;

  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  padding: 0 110px;
`;

export const LogoImage = styled.img`
  width: 100%;
  max-width: 250px;
`;

export const LogoWrapper = styled.div`
  width: 20%;
  max-width: 250px;
  min-width: 0;
`;

export const SocialBar = styled.div`
  display: flex;
  align-items: baseline;
  gap: 50px;
`;

export const SocialLinks = styled.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  gap: 10px;
`;

export const IconLink = styled.a`
  color: ${({ theme }) => theme.text};

  @media (max-width: 320px) {
    width: 18px;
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
