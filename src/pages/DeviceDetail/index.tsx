import { useNavigate, useParams } from "react-router-dom";

import BackArrowButton from "../../assets/icons/BackArrow";
import NextIcon from "../../assets/icons/NextIcon";
import DownloadIcon from "../../assets/icons/DownloadIcon";

import { useDevices } from "../../hooks/useDevices";

import createSlug from "../../utils/createSlug";

import {
  ProductLayout,
  ProductImageBox,
  ProductImage,
  ManualButton,
  ManualLink,
  FunctionsWrapper,
  RelatedTitleWrapper,
  Lamp,
  Ul,
} from "./styles";

import {
  AccentDot,
  BackButtonWrapper,
  BreadcrumbLink,
  BreadcrumbsStyled,
  Container,
  DeviceCard,
  DeviceCardFooter,
  DeviceGrid,
  DeviceImage,
  DeviceName,
  DeviceNameWrapper,
  Subtitle,
  Title,
  TitleRow,
  TopSection,
} from "../Globalstyles";

const DetailProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, error } = useDevices();

  const device = data?.find((device) => device.id === id);
  const devicesByType = data?.filter(
    (item) => item.type === device?.type && item.id !== device?.id,
  );

  const goToDevice = (deviceId: string) => {
    navigate(`/device/${deviceId}`);
    window.scrollTo(0, 0);
  };

  if (isLoading) {
    return <p>Carregando...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <Container>
      <TopSection>
        <BreadcrumbsStyled separator=">">
          <BreadcrumbLink to="/">Produtos</BreadcrumbLink>

          <BreadcrumbLink to={`/device/type/${createSlug(device?.type ?? "")}`}>
            {device?.type}
          </BreadcrumbLink>

          <BreadcrumbLink to={`/device/${device?.id}`}>
            {device?.name}
          </BreadcrumbLink>
        </BreadcrumbsStyled>

        <TitleRow>
          <BackButtonWrapper onClick={() => navigate(-1)}>
            <BackArrowButton size={50} />
          </BackButtonWrapper>

          <Title>{device?.name}</Title>
        </TitleRow>

        <ProductLayout>
          <Lamp>
            <ProductImageBox>
              <ProductImage src={device?.image} alt={device?.name} />
            </ProductImageBox>

            <ManualButton>
              <ManualLink href={device?.manual}>
                Baixar Manual <DownloadIcon />
              </ManualLink>
            </ManualButton>
          </Lamp>

          <FunctionsWrapper>
            <Subtitle>Funções</Subtitle>

            <Ul>
              {device?.functions.map((deviceFunction) => (
                <li key={deviceFunction}>{deviceFunction}</li>
              ))}
            </Ul>
          </FunctionsWrapper>
        </ProductLayout>
      </TopSection>

      <RelatedTitleWrapper>
        <Subtitle>
          Conheça os outros modelos<AccentDot>.</AccentDot>
        </Subtitle>
      </RelatedTitleWrapper>

      <DeviceGrid>
        {devicesByType?.map((relatedDevice) => (
          <DeviceCard
            key={relatedDevice.id}
            onClick={() => goToDevice(relatedDevice.id)}
          >
            <div>
              <DeviceImage src={relatedDevice.image} alt={relatedDevice.name} />
            </div>

            <DeviceCardFooter>
              <DeviceNameWrapper>
                <DeviceName>{relatedDevice.name}</DeviceName>
              </DeviceNameWrapper>

              <NextIcon size={45} />
            </DeviceCardFooter>
          </DeviceCard>
        ))}
      </DeviceGrid>
    </Container>
  );
};

export default DetailProduct;
