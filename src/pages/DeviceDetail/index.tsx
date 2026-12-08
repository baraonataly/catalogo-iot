import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Breadcrumbs } from "@mui/material";
import BackArrowButton from "../../assets/icons/BackArrow";
import type { Device } from "../../types";
import nextIcon from "../../assets/images/arrow-right.svg";
import downloadIcon from "../../assets/images/download-paper.svg";

import {
  ProductHeader,
  ProductLayout,
  ProductImageBox,
  ProductImage,
  ManualButton,
  ManualLink,
  DownloadIcon,
  FunctionsWrapper,
  RelatedTitleWrapper,
} from "./styles";
import {
  AccentDot,
  BackButtonWrapper,
  BreadcrumbLink,
  DetailButton,
  DeviceCard,
  DeviceCardFooter,
  DeviceGrid,
  DeviceImage,
  DeviceImageWrapper,
  DeviceName,
  DeviceNameWrapper,
  Subtitle,
  Text,
  Title,
  TopSection,
} from "../Globalstyles";

const DetailProduct = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const deviceType: string | undefined = location.state?.type;

  const [device, setDevice] = useState<Device>();
  const [sameTypeDevices, setSameTypeDevices] = useState<Device[]>([]);

  const fetchDevice = async () => {
    try {
      fetch("/catalogo/dispositivos.json")
        .then((response) => response.json())
        .then((devices: Device[]) => {
          setDevice(devices.find((item) => item.id === id));
        })
        .catch((error) => {
          console.error("Error loading the JSON file:", error);
        });
    } catch (error) {
      console.error("Erro ao buscar dispositivo", error);
    }
  };
  useEffect(() => {
    fetchDevice();
  }, [location]);

  const fetchSameTypeDevices = async () => {
    try {
      fetch("/catalogo/dispositivos.json")
        .then((response) => response.json())
        .then((devices: Device[]) => {
          setSameTypeDevices(
            devices.filter((item) => item.data.type === deviceType),
          );
        })
        .catch((error) => {
          console.error("Error loading the JSON file:", error);
        });
    } catch (error) {
      console.error("Erro ao buscar dispositivos por tipo", error);
    }
  };
  useEffect(() => {
    fetchSameTypeDevices();
  }, []);

  const goToDevice = (deviceId: string, type: string) => {
    navigate(`/device/${deviceId}`, { state: { type } });
    window.scrollTo(0, 0);
  };

  return (
    <div>
      <TopSection>
        <Breadcrumbs separator=">" color="#5db2c9">
          <BreadcrumbLink to="/">Produtos</BreadcrumbLink>{" "}
          {device?.data.type && (
            <BreadcrumbLink to={`/device/type/${device.data.type}`}>
              {device.data.type}
            </BreadcrumbLink>
          )}
          {device?.name && (
            <BreadcrumbLink to={`/device/${device.id}`}>
              {device.name}
            </BreadcrumbLink>
          )}
        </Breadcrumbs>

        <ProductHeader>
          <BackButtonWrapper onClick={() => navigate(-1)}>
            <BackArrowButton />
          </BackButtonWrapper>
          <div>
            <Title>{device?.name}</Title>
          </div>
        </ProductHeader>

        <ProductLayout>
          <div>
            <ProductImageBox>
              <ProductImage src={device?.data.image} alt={device?.name} />
            </ProductImageBox>
            <div>
              <ManualButton>
                <ManualLink href={device?.data.manual}>
                  Baixar Manual <DownloadIcon src={downloadIcon} alt="" />
                </ManualLink>
              </ManualButton>
            </div>
          </div>

          <FunctionsWrapper>
            <Subtitle>Funções</Subtitle>
            <Text>
              <ul>
                {device?.data.functions.map((deviceFunction) => (
                  <li key={deviceFunction}>{deviceFunction}</li>
                ))}
              </ul>
            </Text>
          </FunctionsWrapper>
        </ProductLayout>
      </TopSection>

      <RelatedTitleWrapper>
        <Subtitle>
          Conheça os outros modelos<AccentDot>.</AccentDot>
        </Subtitle>
      </RelatedTitleWrapper>

      <DeviceGrid>
        {sameTypeDevices
          .filter((relatedDevice) => relatedDevice.id !== id)
          .map((relatedDevice) => (
            <DeviceCard key={relatedDevice.id}>
              <DeviceImageWrapper>
                <DeviceImage
                  src={relatedDevice.data.image}
                  alt={relatedDevice.name}
                />
              </DeviceImageWrapper>
              <DeviceCardFooter>
                <DeviceNameWrapper>
                  <DeviceName>{relatedDevice.name}</DeviceName>
                </DeviceNameWrapper>
                <DetailButton
                  onClick={() =>
                    goToDevice(relatedDevice.id, relatedDevice.data.type)
                  }
                  aria-label={`Ver detalhes de ${relatedDevice.name}`}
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

export default DetailProduct;
