import { useEffect, useState } from "react";
import type { Device } from "../types/types";
import { getDevices } from "../services/api";

export function useDevices() {
  const [data, setData] = useState<Device[]>();
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDevices() {
      setError("");
      setLoading(true);

      try {
        const data = await getDevices();
        setData(data);
      } catch {
        setError("Não foi possível carregar a lista de dispositivos.");
      } finally {
        setLoading(false);
      }
    }

    fetchDevices();
  }, []);

  return { data, isLoading, error };
}
