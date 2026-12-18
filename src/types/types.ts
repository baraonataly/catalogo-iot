export interface Device {
  id: string;
  name: string;
  type: string;
  image: string;
  description: string;
  manual: string;
  functions: string[];
}

export interface TypeDescription {
  type: string;
  description: string;
}
