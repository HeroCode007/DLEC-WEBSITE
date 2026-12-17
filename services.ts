// The list of services shown in the header menu, the homepage, the footer and
// the quote form.
// Phase 2 renamed the two mismatched 2.0 URLs; the old ones 301-redirect in
// vercel.json (line-length-calibration -> pressure-calibration,
// construction-calibration -> glassware-calibration).
// Phase 3 added an icon, a one-line summary and a group (for the Services
// mega-menu) to each service. Summaries are the 2.0 homepage wording.

import type { LucideIcon } from 'lucide-react';
import {
  Thermometer,
  Gauge,
  Scale,
  Volume2,
  Lightbulb,
  Waves,
  Zap,
  Wrench,
  FlaskConical,
  Ruler,
} from 'lucide-react';

export type ServiceGroup = 'thermal' | 'mechanical' | 'electrical';

export interface ServiceLink {
  id: string; // value sent with the quote form
  name: string;
  /** Short name for menus and cards */
  short: string;
  path: string;
  summary: string;
  icon: LucideIcon;
  group: ServiceGroup;
}

export const SERVICE_GROUPS: { id: ServiceGroup; name: string; blurb: string }[] = [
  { id: 'thermal', name: 'Thermal & Fluid', blurb: 'Heat, pressure and flow' },
  { id: 'mechanical', name: 'Mechanical & Laboratory', blurb: 'Mass, force, length and volume' },
  { id: 'electrical', name: 'Electrical & Environmental', blurb: 'Electrical, sound and light' },
];

export const SERVICES: ServiceLink[] = [
  {
    id: 'temperature',
    name: 'Temperature Calibration',
    short: 'Temperature',
    path: '/services/temperature-calibration',
    summary: 'Thermocouples, medical freezers, autoclaves, data loggers and temperature monitoring devices.',
    icon: Thermometer,
    group: 'thermal',
  },
  {
    id: 'pressure',
    name: 'Pressure Calibration',
    short: 'Pressure',
    path: '/services/pressure-calibration',
    summary: 'Pressure gauges, manometers and transducers for safe, accurate readings.',
    icon: Gauge,
    group: 'thermal',
  },
  {
    id: 'weighing',
    name: 'Weighing & Scales Calibration',
    short: 'Weighing & Scales',
    path: '/services/weighing-scales-calibration',
    summary: 'Laboratory balances, scales and weights, with traceable certificates.',
    icon: Scale,
    group: 'mechanical',
  },
  {
    id: 'sound',
    name: 'Sound Level Calibration',
    short: 'Sound Level',
    path: '/services/sound-level-calibration',
    summary: 'Sound level and noise meters for workplace safety measurements.',
    icon: Volume2,
    group: 'electrical',
  },
  {
    id: 'light',
    name: 'Light/Lux Meter Calibration',
    short: 'Light / Lux',
    path: '/services/light-lux-calibration',
    summary: 'Photometric light and lux meters for precise illuminance measurements.',
    icon: Lightbulb,
    group: 'electrical',
  },
  {
    id: 'flow',
    name: 'Flow Equipment Calibration',
    short: 'Flow Equipment',
    path: '/services/flow-equipment-calibration',
    summary: 'Flow meters and sensors for water and fluids, on-site or in the lab.',
    icon: Waves,
    group: 'thermal',
  },
  {
    id: 'electrical',
    name: 'Electrical Test Equipment Calibration',
    short: 'Electrical Test',
    path: '/services/electrical-test-calibration',
    summary: 'Multimeters, clamp meters and electrical testers.',
    icon: Zap,
    group: 'electrical',
  },
  {
    id: 'force',
    name: 'Force Calibration',
    short: 'Force',
    path: '/services/force-calibration',
    summary: 'Load cells and force measurement devices from 5 N to 2000 kN.',
    icon: Wrench,
    group: 'mechanical',
  },
  {
    id: 'glassware',
    name: 'Glassware Calibration',
    short: 'Glassware',
    path: '/services/glassware-calibration',
    summary: 'Laboratory glassware and volumetric instruments, with documentation.',
    icon: FlaskConical,
    group: 'mechanical',
  },
  {
    id: 'line-length-dimensions',
    name: 'Line Length & Dimensions Calibration',
    short: 'Length & Dimensions',
    path: '/services/line-length-dimensions-calibration',
    summary: 'Rulers, calipers, micrometers and length measuring instruments.',
    icon: Ruler,
    group: 'mechanical',
  },
];

export const serviceById = (id: string) => SERVICES.find((s) => s.id === id);
