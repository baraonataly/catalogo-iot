import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Title } from "../Globalstyles";
import {
  PageTitleWrapper,
  CategoryList,
  CategoryCard,
  CategoryImage,
  CategoryName,
} from "./styles";
import type { Device } from "../../types";

const Home = () => {
  const [categories, setCategories] = useState<Device[] | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        fetch("/catalogo/1pertype.json")
          .then((response) => response.json())
          .then((data) => {
            setCategories(data);
          })
          .catch((error) => {
            console.error("Error loading the JSON file:", error);
          });
      } catch (error) {
        console.error("Erro ao buscar categorias", error);
      }
    };

    fetchCategories();
  }, []);

  const goToCategory = (type: string) => {
    navigate(`/device/type/${type}`);
  };

  return (
    <div>
      <PageTitleWrapper>
        <Title>Conheça Nossos Produtos</Title>
      </PageTitleWrapper>
      <CategoryList>
        {categories &&
          categories.map((category) => (
            <CategoryCard
              key={category.id}
              onClick={() => goToCategory(category.data.type)}
            >
              <div>
                <CategoryImage src={category.data.image} alt={category.name} />
              </div>

              <CategoryName>{category.data.type}</CategoryName>
            </CategoryCard>
          ))}
      </CategoryList>
    </div>
  );
};

export default Home;
