import { useEffect, useState } from "react";
import { getDescriptionDevicesByType } from "../services/api";
import type { TypeDescription } from "../types/types";

export function useCategoryDescription(type: string) {
  const [data, setData] = useState<TypeDescription>();
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCategoryDescription() {
      setError("");
      setLoading(true);

      try {
        const data = await getDescriptionDevicesByType(type);
        setData(data);
      } catch {
        setError("Não foi possível carregar as informações desta categoria.");
      } finally {
        setLoading(false);
      }
    }

    fetchCategoryDescription();
  }, [type]);

  return { data, isLoading, error };
}
