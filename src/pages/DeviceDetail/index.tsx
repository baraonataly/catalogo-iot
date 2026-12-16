import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import BackArrowButton from "../../assets/icons/BackArrow";
import type { Device } from "../../types";
import NextIcon from "../../assets/icons/NextIcon";
import DownloadIcon from "../../assets/icons/DownloadIcon";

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
    <Container>
      <TopSection>
        <BreadcrumbsStyled separator=">">
          <BreadcrumbLink to="/">Produtos</BreadcrumbLink>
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
              <ProductImage src={device?.data.image} alt={device?.name} />
            </ProductImageBox>

            <ManualButton>
              <ManualLink href={device?.data.manual}>
                Baixar Manual <DownloadIcon />
              </ManualLink>
            </ManualButton>
          </Lamp>

          <FunctionsWrapper>
            <Subtitle>Funções</Subtitle>

            <Ul>
              {device?.data.functions.map((deviceFunction) => (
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
        {sameTypeDevices
          .filter((relatedDevice) => relatedDevice.id !== id)
          .map((relatedDevice) => (
            <DeviceCard
              key={relatedDevice.id}
              onClick={() =>
                goToDevice(relatedDevice.id, relatedDevice.data.type)
              }
            >
              <div>
                <DeviceImage
                  src={relatedDevice.data.image}
                  alt={relatedDevice.name}
                />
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
