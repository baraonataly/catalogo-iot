import React from "react";
import { Link } from "react-router-dom";

import {
  Container,
  IconLink,
  LogoImage,
  LogoWrapper,
  SocialBar,
  ThemeSwitch,
} from "./styles";

import InstagramButton from "../../assets/icons/Instagram";
import LinkedinButton from "../../assets/icons/Linkedin";
import YoutubeButton from "../../assets/icons/Youtube";
import FacebookButton from "../../assets/icons/Facebook";

const Navbar = ({
  isDarkTheme,
  setIsDarkTheme,
}: {
  isDarkTheme: boolean;
  setIsDarkTheme: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const toggleTheme = () => setIsDarkTheme((prev) => !prev);

  return (
    <Container>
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
        <ThemeSwitch checked={!isDarkTheme} onChange={toggleTheme} />
      </SocialBar>
    </Container>
  );
};
export default Navbar;
