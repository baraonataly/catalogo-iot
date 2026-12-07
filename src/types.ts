export interface Device {
  id: string;
  name: string;
  data: deviceData;
}

export interface deviceData {
  type: string;
  image: string;
  manual: string;
  functions: string[];
}
