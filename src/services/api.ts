import type { Device, TypeDescription } from "../types/types";
import createSlug from "../utils/createSlug";
import { getJson } from "./http";

export const getDevices = () => getJson<Device[]>("/catalogo/devices.json");

export const getFeaturedDevices = () =>
  getJson<Device[]>("/catalogo/category-devices.json");

export const getTypeDevices = () =>
  getJson<TypeDescription[]>("/catalogo/categories.json");

export const getDescriptionDevicesByType = async (slug: string) => {
  const devices = await getTypeDevices();
  return devices.find((device) => createSlug(device.type) === slug);
};
