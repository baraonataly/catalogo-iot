import type { Device, TypeDescription } from "../types/types";
import { getJson } from "./http";

export const getDevices = () => getJson<Device[]>("/catalogo/devices.json");

export const getFeaturedDevices = () =>
  getJson<Device[]>("/catalogo/category-devices.json");

export const getTypeDevices = () =>
  getJson<TypeDescription[]>("/catalogo/categories.json");

export const getDescriptionDevicesByType = async (type: string) => {
  const devices = await getTypeDevices();
  return devices.find((device) => device.type === type);
};
