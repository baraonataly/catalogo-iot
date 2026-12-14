import Switch from "@mui/material/Switch";
import { styled } from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  width: 98dvw;
`;

export const LogoImage = styled.img`
  width: 20dvw;
  max-width: 250px;
`;

export const LogoWrapper = styled.div`
  margin-left: 15dvw;
  width: 60%;

  @media (max-width: 440px) {
    margin-left: 2dvw;
  }
`;

export const SocialBar = styled.div`
  display: flex;
  align-items: baseline;
`;

export const IconLink = styled.a`
  color: ${({ theme }) => theme.text};
  margin: 0 6px;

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
