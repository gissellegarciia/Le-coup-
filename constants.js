// constants.js
export const COLORS = {
  numberColor: "#ffd600",
  secondaryColor: "#ffd600"
};

export const SECTIONS = [
  'LE COUPÉ',
  'US',
  'METODOLOGÍA', 
  'PALMARÉS',
  'CONTACTO',
  'CIRCUITOS'
];

export const TEXT_LINES = [
  <div key="1">SINCE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2013</div>,
  <div key="2">FOR&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;WINNERS</div>,
  <div key="3">SMART&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ENGINEERING</div>,
  <div key="4">PROFESIONAL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; KARTING</div>
];

export const formatTime = (timeInMs) => {
  if (timeInMs === null) return "--:--.---";
  
  const totalSeconds = Math.floor(timeInMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = timeInMs % 1000;
  
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
};

export const getRotatedLines = (index) => {
  return [
    TEXT_LINES[(index + 1) % 4],
    TEXT_LINES[(index + 2) % 4],
    TEXT_LINES[(index + 3) % 4],
    TEXT_LINES[index % 4]
  ];
};