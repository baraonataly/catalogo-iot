import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import BackArrowButton from "../../assets/icons/BackArrow";
import nextIcon from "../../assets/images/arrow-right.svg";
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
  DeviceImageWrapper,
  DeviceImage,
  DeviceCardFooter,
  DeviceNameWrapper,
  DeviceName,
  DetailButton,
} from "../Globalstyles";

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
    <div>
      <TopSection>
        <Breadcrumbs separator=">" color="#5db2c9">
          <BreadcrumbLink to="/">Produtos</BreadcrumbLink>
          <BreadcrumbLink to={`/device/type/${deviceType}`}>
            {deviceType}
          </BreadcrumbLink>
        </Breadcrumbs>

        <TitleRow>
          <BackButtonWrapper>
            <BackArrowButton />
          </BackButtonWrapper>

          <div>
            <Title>
              Nossos {deviceType}
              <AccentDot>.</AccentDot>
            </Title>
          </div>
        </TitleRow>

        <Subtitle>Apresentação</Subtitle>

        {typeDescription?.description.split("\\").map((paragraph, index) => (
          <Text key={index}>{paragraph}</Text>
        ))}

        <Subtitle>Modelos</Subtitle>
      </TopSection>

      <DeviceGrid>
        {devices &&
          devices.map((device) => (
            <DeviceCard key={device.id}>
              <DeviceImageWrapper>
                <DeviceImage src={device.data.image} alt={device.name} />
              </DeviceImageWrapper>
              <DeviceCardFooter>
                <DeviceNameWrapper>
                  <DeviceName>{device.name}</DeviceName>
                </DeviceNameWrapper>

                <DetailButton
                  onClick={() => goToDevice(device.id, device.data.type)}
                  aria-label={`Ver detalhes de ${device.name}`}
                >
                  <img src={nextIcon} alt="" />
                </DetailButton>
              </DeviceCardFooter>
            </DeviceCard>
          ))}
      </DeviceGrid>
    </div>
  );
};

export default TypeProducts;
