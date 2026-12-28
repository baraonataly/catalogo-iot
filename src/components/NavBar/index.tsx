import React, { type Dispatch, type SetStateAction } from "react";
import { Link } from "react-router-dom";

import {
  Container,
  ContentWrapper,
  IconLink,
  LogoImage,
  LogoWrapper,
  SocialBar,
  SocialLinks,
  ThemeSwitch,
} from "./styles";

import InstagramButton from "../../assets/icons/Instagram";
import LinkedinButton from "../../assets/icons/Linkedin";
import YoutubeButton from "../../assets/icons/Youtube";
import FacebookButton from "../../assets/icons/Facebook";

interface NavbarProps {
  isDarkTheme: boolean;
  setIsDarkTheme: Dispatch<SetStateAction<boolean>>;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkTheme, setIsDarkTheme }) => {
  const toggleTheme = () => setIsDarkTheme((prev) => !prev);

  return (
    <Container>
      <ContentWrapper>
        <LogoWrapper>
          <Link to="/">
            <LogoImage
              src={
                isDarkTheme
                  ? "/catalogo/logo-dark.svg"
                  : "/catalogo/logo-light.svg"
              }
              alt="Catálogo IoT"
            />
          </Link>
        </LogoWrapper>

        <SocialBar>
          <SocialLinks>
            <IconLink href="https://www.instagram.com">
              <InstagramButton />
            </IconLink>
            <IconLink href="https://www.linkedin.com">
              <LinkedinButton />
            </IconLink>
            <IconLink href="https://www.youtube.com">
              <YoutubeButton />
            </IconLink>
            <IconLink href="https://www.facebook.com">
              <FacebookButton />
            </IconLink>
          </SocialLinks>
          <ThemeSwitch checked={!isDarkTheme} onChange={toggleTheme} />
        </SocialBar>
      </ContentWrapper>
    </Container>
  );
};
export default Navbar;
