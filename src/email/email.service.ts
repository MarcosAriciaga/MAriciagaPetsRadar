import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { envs } from '../config/envs';

@Injectable()
export class EmailService {
    private transporter: nodemailer.Transporter;
    private readonly logger = new Logger('EmailService');

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: envs.MAILER_SERVICE,
            auth: {
                user: envs.MAILER_EMAIL,
                pass: envs.MAILER_PASSWORD,
            },
        });
    }

    async sendMatchNotification(ownerEmail: string, matchData: any) {
        const { foundPet, mapUrl } = matchData;

        const htmlBody = `
      <h2>¡Alerta de PetRadar! 🐾</h2>
      <p>Alguien ha encontrado una mascota cerca del área donde se perdió la tuya y queremos que lo verifiques.</p>
      
      <h3>Datos de la mascota encontrada:</h3>
      <ul>
        <li><strong>Especie:</strong> ${foundPet.species}</li>
        <li><strong>Raza:</strong> ${foundPet.breed || 'No identificada'}</li>
        <li><strong>Color:</strong> ${foundPet.color}</li>
        <li><strong>Descripción:</strong> ${foundPet.description}</li>
      </ul>

      <h3>Contacto de quien la encontró:</h3>
      <ul>
        <li><strong>Nombre:</strong> ${foundPet.finder_name}</li>
        <li><strong>Teléfono:</strong> ${foundPet.finder_phone}</li>
        <li><strong>Correo:</strong> ${foundPet.finder_email}</li>
      </ul>

      <h3>Mapa de coincidencia:</h3>
      <p>Punto rojo (Donde se perdió) | Punto azul (Donde se encontró)</p>
      <img src="${mapUrl}" alt="Mapa de ubicaciones" style="border-radius: 8px; max-width: 100%;"/>
    `;

        try {
            await this.transporter.sendMail({
                from: `"PetRadar" <${envs.MAILER_EMAIL}>`,
                to: ownerEmail,
                subject: '¡Posible coincidencia de tu mascota perdida! 🚨',
                html: htmlBody,
            });
            this.logger.log(`Correo enviado con éxito a ${ownerEmail}`);
        } catch (error) {
            this.logger.error('Error al enviar el correo. Verifica las credenciales en tu .env', error);
        }
    }
}