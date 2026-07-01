export type Hotspot = {
  pitch: number;
  yaw: number;
  target: string;
  label?: string;
};

export type Scene = {
  id: string;
  image: string;
  hotspots?: Hotspot[];
};
