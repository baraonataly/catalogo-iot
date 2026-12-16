import type { SVGProps } from "react";

interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  "width" | "height" | "color"
> {
  size?: number;
  color?: string;
}

const YoutubeIcon = ({
  size = 19,
  color = "currentColor",
  ...props
}: IconProps) => (
  <svg
    width={size * (26 / 19)}
    height={size}
    viewBox="0 0 26 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M23.1637 1.06105C24.2652 1.36331 25.1327 2.25393 25.4271 3.38494C25.9621 5.43476 25.9621 9.71172 25.9621 9.71172C25.9621 9.71172 25.9621 13.9885 25.4271 16.0385C25.1327 17.1695 24.2652 18.0601 23.1637 18.3625C21.1674 18.9117 13.1621 18.9117 13.1621 18.9117C13.1621 18.9117 5.15668 18.9117 3.16032 18.3625C2.05879 18.0601 1.1913 17.1695 0.896897 16.0385C0.362061 13.9885 0.362061 9.71172 0.362061 9.71172C0.362061 9.71172 0.362061 5.43476 0.896897 3.38494C1.1913 2.25393 2.05879 1.36331 3.16032 1.06105C5.15668 0.511719 13.1621 0.511719 13.1621 0.511719C13.1621 0.511719 21.1674 0.511719 23.1637 1.06105ZM10.762 6.11182V14.1118L17.162 10.112L10.762 6.11182Z"
      fill={color}
    />
  </svg>
);

export default YoutubeIcon;
