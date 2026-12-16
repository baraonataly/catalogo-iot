import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BackArrowButton from "../../assets/icons/BackArrow";
import type { Device } from "../../types";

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
import NextIcon from "../../assets/icons/NextIcon";

interface TypeDescription {
  type: string;
  description: string;
}

const TypeProducts = () => {
  const navigate = useNavigate();
  const { type: deviceType } = useParams();

  const [devices, setDevices] = useState<Device[] | null>(null);
  const [typeDescription, setTypeDescription] = useState<TypeDescription>();

  const fetchDevicesByType = async () => {
    try {
      fetch("/catalogo/dispositivos.json")
        .then((response) => response.json())
        .then((data: Device[]) => {
          setDevices(data.filter((device) => device.data.type === deviceType));
        })
        .catch((error) => {
          console.error("Error loading the JSON file:", error);
        });
    } catch (error) {
      console.error("Erro ao buscar dispositivos:", error);
    }
  };
  useEffect(() => {
    fetchDevicesByType();
  }, [deviceType]);

  const fetchTypeDescription = async () => {
    try {
      fetch("/catalogo/types.json")
        .then((response) => response.json())
        .then((data: TypeDescription[]) => {
          setTypeDescription(data.find((item) => item.type === deviceType));
        })
        .catch((error) => {
          console.error("Error loading the JSON file:", error);
        });
    } catch (error) {
      console.error("Erro ao buscar descrição do tipo:", error);
    }
  };
  useEffect(() => {
    fetchTypeDescription();
  }, [deviceType]);

  const goToDevice = (id: string, type: string) => {
    navigate(`/device/${id}`, { state: { type } });
    window.scrollTo(0, 0);
  };

  return (
    <Container>
      <TopSection>
        <div>
          <BreadcrumbsStyled separator=">">
            <BreadcrumbLink to="/">Produtos</BreadcrumbLink>
            <BreadcrumbLink to={`/device/type/${deviceType}`}>
              {deviceType}
            </BreadcrumbLink>
          </BreadcrumbsStyled>

          <TitleRow>
            <BackButtonWrapper onClick={() => navigate(-1)}>
              <BackArrowButton size={50} />
            </BackButtonWrapper>

            <Title>
              {deviceType}
              <AccentDot>.</AccentDot>
            </Title>
          </TitleRow>
        </div>

        <Subtitle>Apresentação</Subtitle>

        {typeDescription?.description.split("\\").map((paragraph, index) => (
          <Text key={index}>{paragraph}</Text>
        ))}
      </TopSection>

      <ModelsWrapper>
        <Subtitle>Modelos</Subtitle>
      </ModelsWrapper>

      <DeviceGrid>
        {devices &&
          devices.map((device) => (
            <DeviceCard
              key={device.id}
              onClick={() => goToDevice(device.id, device.data.type)}
            >
              <div>
                <DeviceImage src={device.data.image} alt={device.name} />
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
