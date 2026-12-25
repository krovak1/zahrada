// Pevné body světa za samotou: les a vesnice. Bez závislostí, používá je terén i stavby.
export const VX = -235, VZ = -2, VH = 1.6, SILV = 22;
export const LES = { x: -113, z: 18, rx: 29, rz: 74 };
export const HAJ = { x: -104, z: 52, y: 1.1, posed: { x: -128, z: -20, y: 1.6 } };
// rozhledna stojí na kopečku u cesty k lesu, větrníky na loukách, všechno mimo ves
export const ROZ = { x: -58, z: 50, h: 4.6 }, VETRNIKY = [[-42, -78], [-80, -112], [-16, 118], [-78, 128], [58, 104]];
export const SOLAR = { x: -62, z: -62, w: 30, d: 24 };
export const ROVNO2 = [[ROZ.x, ROZ.z, 7, 27, ROZ.h], [VX, 4, 110, 150, VH], [HAJ.x, HAJ.z, 9, 18, HAJ.y], [HAJ.posed.x, HAJ.posed.z, 5, 14, HAJ.posed.y]];
