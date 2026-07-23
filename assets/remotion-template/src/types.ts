export type LayerRole = 'primary' | 'secondary' | 'tertiary' | 'foreground';
export type EnterFrom = 'left' | 'right' | 'top' | 'bottom';

export type PaperLayer = {
  id: string;
  src: string;
  role: LayerRole;
  x: number;
  y: number;
  width: number;
  z: number;
  delay: number;
  enterFrom: EnterFrom;
  opacity?: number;
  flipX?: boolean;
  rotate?: number;
  sfx?: string;
};

export type PaperSceneData = {
  id: string;
  start: number;
  duration: number;
  background: string;
  backgroundPosition?: string;
  palette: 'ivory' | 'cinnabar';
  eyebrow: string;
  title: string;
  voice?: string;
  captions: Array<{
    start: number;
    end: number;
    text: string;
  }>;
  layers: PaperLayer[];
};

export type PaperScript = {
  title: string;
  fps: number;
  width: number;
  height: number;
  audio?: {
    music?: string;
  };
  scenes: PaperSceneData[];
};
