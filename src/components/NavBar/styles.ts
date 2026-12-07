import { styled } from "styled-components";
import { Switch } from "@mui/material";

export const Container = styled.div`
  display: flex;
  align-items: center;
  width: 98dvw;
`;

export const LogoImage = styled.img`
  width: 40dvw;
  max-width: 160px;

  @media (max-width: 320px) {
    width: 35dvw;
  }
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
  margin-left: 2dvw;

  @media (max-width: 425px) {
    margin-left: 0;
  }

  & .MuiSwitch-switchBase {
    &.Mui-checked {
      transform: translateX(13px);
      color: #fff;
      & + .MuiSwitch-track {
        background-color: #34c759;
        opacity: 1;
      }
    }
  }

  & .MuiSwitch-thumb {
    margin-top: 5px;
    width: 22px;
    height: 20px;
  }

  & .MuiSwitch-track {
    border-radius: 21px;
    width: 70px;
    height: 24px;
    background-color: #787880;
  }
`;
