import { useNavigate, useParams } from "react-router-dom";

import BackArrowButton from "../../assets/icons/BackArrow";
import NextIcon from "../../assets/icons/NextIcon";

import { useDevices } from "../../hooks/useDevices";
import { useCategoryDescription } from "../../hooks/useCategoryDescription";

import {
  TopSection,
  BreadcrumbLink,
  TitleRow,
  BackButtonWrapper,
  Title,
  Subtitle,
  Text,
  AccentDot,
  DeviceGrid,
  DeviceCard,
  DeviceImage,
  DeviceCardFooter,
  DeviceNameWrapper,
  DeviceName,
  BreadcrumbsStyled,
  Container,
  ModelsWrapper,
} from "../Globalstyles";

const TypeProducts = () => {
  const navigate = useNavigate();
  const { type: deviceType } = useParams();

  const { data, isLoading, error } = useDevices();
  const {
    data: dataDescription,
    isLoading: isLoadingDescription,
    error: errorDescription,
  } = useCategoryDescription(deviceType ?? "");

  const devicesByType = data?.filter(
    (device) => device.type === dataDescription?.type,
  );

  const goToDevice = (id: string) => {
    navigate(`/device/${id}`);
    window.scrollTo(0, 0);
  };

  if (isLoading || isLoadingDescription) {
    return <p>Carregando...</p>;
  }

  if (error || errorDescription) {
    return <p>{error || errorDescription}</p>;
  }

  return (
    <Container>
      <TopSection>
        <div>
          <BreadcrumbsStyled separator=">">
            <BreadcrumbLink to="/">Produtos</BreadcrumbLink>
            <BreadcrumbLink to={`/device/type/${deviceType}`}>
              {dataDescription?.type}
            </BreadcrumbLink>
          </BreadcrumbsStyled>

          <TitleRow>
            <BackButtonWrapper onClick={() => navigate(-1)}>
              <BackArrowButton size={50} />
            </BackButtonWrapper>

            <Title>
              {dataDescription?.type}
              <AccentDot>.</AccentDot>
            </Title>
          </TitleRow>
        </div>

        <Subtitle>Apresentação</Subtitle>

        {dataDescription?.description.split("\\").map((paragraph) => (
          <Text key={paragraph}>{paragraph}</Text>
        ))}
      </TopSection>

      <ModelsWrapper>
        <Subtitle>Modelos</Subtitle>
      </ModelsWrapper>

      <DeviceGrid>
        {devicesByType?.map((device) => (
          <DeviceCard key={device.id} onClick={() => goToDevice(device.id)}>
            <div>
              <DeviceImage src={device.image} alt={device.name} />
            </div>
            <DeviceCardFooter>
              <DeviceNameWrapper>
                <DeviceName>{device.name}</DeviceName>
              </DeviceNameWrapper>

              <NextIcon size={45} />
            </DeviceCardFooter>
          </DeviceCard>
        ))}
      </DeviceGrid>
    </Container>
  );
};

export default TypeProducts;
