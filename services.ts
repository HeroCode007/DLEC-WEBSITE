// The list of services shown in the header menu and the quote form.
// URLs are unchanged from 2.0; renaming the two mismatched ones
// (line-length-calibration -> pressure, construction-calibration -> glassware)
// is a Phase 2 task and needs 301 redirects.

export interface ServiceLink {
  id: string; // value sent with the quote form
  name: string;
  path: string;
}

export const SERVICES: ServiceLink[] = [
  { id: 'temperature', name: 'Temperature Calibration', path: '/services/temperature-calibration' },
  { id: 'pressure', name: 'Pressure Calibration', path: '/services/line-length-calibration' },
  { id: 'weighing', name: 'Weighing & Scales Calibration', path: '/services/weighing-scales-calibration' },
  { id: 'sound', name: 'Sound Level Calibration', path: '/services/sound-level-calibration' },
  { id: 'light', name: 'Light/Lux Meter Calibration', path: '/services/light-lux-calibration' },
  { id: 'flow', name: 'Flow Equipment Calibration', path: '/services/flow-equipment-calibration' },
  { id: 'electrical', name: 'Electrical Test Equipment Calibration', path: '/services/electrical-test-calibration' },
  { id: 'force', name: 'Force Calibration', path: '/services/force-calibration' },
  { id: 'glassware', name: 'Glassware Calibration', path: '/services/construction-calibration' },
  { id: 'line-length-dimensions', name: 'Line Length & Dimensions Calibration', path: '/services/line-length-dimensions-calibration' },
];
