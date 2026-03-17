import { envs } from '../config/envs';

export const generateMapboxStaticImage = (
    lostLng: number,
    lostLat: number,
    foundLng: number,
    foundLat: number,
) => {
    // pin-s-a+f00 (rojo para perdida), pin-s-b+00f (azul para encontrada)
    const markerLost = `pin-s-a+f00(${lostLng},${lostLat})`;
    const markerFound = `pin-s-b+00f(${foundLng},${foundLat})`;
    const token = envs.MAPBOX_TOKEN;

    return `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/${markerLost},${markerFound}/auto/600x400?access_token=${token}`;
};