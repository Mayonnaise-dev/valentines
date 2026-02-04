export interface Position {
  x: number;
  y: number;
}

export interface BunnyProps {
  delay: number;
  scale: number;
  left: string;
  top: string;
  animationType: 'spin' | 'bounce' | 'wiggle';
}
