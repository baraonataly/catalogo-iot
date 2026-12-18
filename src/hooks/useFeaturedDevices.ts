import { useState, useEffect } from "react";
import type { Device } from "../types/types";
import { getFeaturedDevices } from "../services/api";

export function useFeaturedDevices() {
  const [data, setData] = useState<Device[]>();
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchFeaturedDevices() {
      setError("");
      setLoading(true);

      try {
        const data = await getFeaturedDevices();
        setData(data);
      } catch {
        setError("Não foi possível carregar os dispositivos em destaque.");
      } finally {
        setLoading(false);
      }
    }

    fetchFeaturedDevices();
  }, []);

  return { data, isLoading, error };
}
