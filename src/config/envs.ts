// src/config/envs.ts
import 'dotenv/config';

export const envs = {
    PORT: process.env.PORT || 3000,

    // Database
    DB_HOST: process.env.DB_HOST,
    DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,

    // Mailer & Mapbox
    MAILER_EMAIL: process.env.MAILER_EMAIL,
    MAILER_PASSWORD: process.env.MAILER_PASSWORD,
    MAILER_SERVICE: process.env.MAILER_SERVICE,
    MAPBOX_TOKEN: process.env.MAPBOX_TOKEN,
};