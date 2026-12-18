import { useNavigate } from "react-router-dom";

import { useFeaturedDevices } from "../../hooks/useFeaturedDevices";

import { Title } from "../Globalstyles";
import {
  PageTitleWrapper,
  CategoryList,
  CategoryCard,
  CategoryImage,
  CategoryName,
} from "./styles";
import createSlug from "../../utils/createSlug";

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
    <div>
      <PageTitleWrapper>
        <Title>Conheça Nossos Produtos</Title>
      </PageTitleWrapper>

      <CategoryList>
        {data?.map((category) => (
          <CategoryCard
            key={category.id}
            onClick={() => goToCategory(category.type)}
          >
            <div>
              <CategoryImage src={category.image} alt={category.name} />
            </div>

            <CategoryName>{category.type}</CategoryName>
          </CategoryCard>
        ))}
      </CategoryList>
    </div>
  );
};

export default Home;
