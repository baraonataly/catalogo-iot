import { useNavigate } from "react-router-dom";

import { useFeaturedDevices } from "../../hooks/useFeaturedDevices";

import createSlug from "../../utils/createSlug";

import { DeviceImage, Title } from "../Globalstyles";
import {
  CategoryCard,
  CategoryList,
  CategoryName,
  Container,
  PageTitleWrapper,
} from "./styles";

const Home = () => {
  const { data, isLoading, error } = useFeaturedDevices();

  const navigate = useNavigate();

  const goToCategory = (type: string) => {
    navigate(`/device/type/${createSlug(type)}`);
  };

  if (isLoading) {
    return <p>Carregando...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <Container>
      <PageTitleWrapper>
        <Title>Conheça Nossos Produtos</Title>
      </PageTitleWrapper>

      <CategoryList>
        {data?.map((category) => (
          <CategoryCard
            key={category.id}
            onClick={() => goToCategory(category.type)}
          >
            <DeviceImage src={category.image} alt={category.name} />

            <CategoryName>{category.type}</CategoryName>
          </CategoryCard>
        ))}
      </CategoryList>
    </Container>
  );
};

export default Home;
