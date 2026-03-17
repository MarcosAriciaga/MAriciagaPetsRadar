import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFoundPetDto } from './dto/create-found-pet.dto';
import { UpdateFoundPetDto } from './dto/update-found-pet.dto';
import { FoundPet } from './entities/found-pet.entity';
import { LostPet } from '../lost-pets/entities/lost-pet.entity';
import { EmailService } from '../email/email.service';
import { generateMapboxStaticImage } from '../utils/mapbox.util';
import type { Point } from 'geojson';

@Injectable()
export class FoundPetsService {
  constructor(
    @InjectRepository(FoundPet)
    private readonly foundPetRepository: Repository<FoundPet>,
    @InjectRepository(LostPet)
    private readonly lostPetRepository: Repository<LostPet>,
    private readonly emailService: EmailService,
  ) { }

  async create(createFoundPetDto: CreateFoundPetDto) {
    const { lat, lng, ...restData } = createFoundPetDto;

    const location: Point = {
      type: 'Point',
      coordinates: [lng, lat],
    };

    const newFoundPet = this.foundPetRepository.create({
      ...restData,
      location,
    });
    const savedFoundPet = await this.foundPetRepository.save(newFoundPet);

    // BÚSQUEDA DEL RADIO DE 500m
    const possibleMatches = await this.lostPetRepository
      .createQueryBuilder('lost_pet')
      .where('lost_pet.is_active = :isActive', { isActive: true })
      .andWhere(
        `ST_DWithin(
          lost_pet.location,
          ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
          500
        )`,
        { lng, lat }
      )
      .getMany();

    // PROCESO DE ENVÍO DE CORREOS
    if (possibleMatches.length > 0) {
      for (const lostPet of possibleMatches) {
        // En GeoJSON [0] es Longitud y [1] es Latitud
        const lostLng = lostPet.location.coordinates[0];
        const lostLat = lostPet.location.coordinates[1];

        const mapUrl = generateMapboxStaticImage(lostLng, lostLat, lng, lat);

        // Disparamos el correo en segundo plano (sin 'await' para no trabar la API)
        this.emailService.sendMatchNotification(lostPet.owner_email, {
          foundPet: savedFoundPet,
          mapUrl,
        });
      }
    }

    return {
      message: 'Mascota registrada correctamente',
      foundPet: savedFoundPet,
      matchesFound: possibleMatches.length,
    };
  }

  findAll() { return this.foundPetRepository.find(); }
  findOne(id: number) { return `This action returns a #${id} foundPet`; }
  update(id: number, updateFoundPetDto: UpdateFoundPetDto) { return `This action updates a #${id} foundPet`; }
  remove(id: number) { return `This action removes a #${id} foundPet`; }
}