import { LucideIcon } from 'lucide-react';

export enum NodeType {
  HANDHELD = 'HANDHELD',
  MOBILE = 'MOBILE',
  HOME = 'HOME',
  DEAD_SPOT = 'DEAD_SPOT',
  HIGH_ALTITUDE = 'HIGH_ALTITUDE',
}

export interface SettingItem {
  label: string;
  value: string;
  subValue?: string; // For extra details like "KNOWN_ONLY"
  description?: string;
}

export interface NodeConfiguration {
  id: NodeType;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  firmware: string;
  color: string;
  settings: SettingItem[];
  tips: string[];
}