import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLostPetDto } from './dto/create-lost-pet.dto';
import { UpdateLostPetDto } from './dto/update-lost-pet.dto';
import { LostPet } from './entities/lost-pet.entity';
import type { Point } from 'geojson';

@Injectable()
export class LostPetsService {
  constructor(
    @InjectRepository(LostPet)
    private readonly lostPetRepository: Repository<LostPet>,
  ) { }

  async create(createLostPetDto: CreateLostPetDto) {
    const { lat, lng, ...restData } = createLostPetDto;

    // Regla de Oro en GeoJSON/PostGIS: Siempre es [Longitud, Latitud]
    const location: Point = {
      type: 'Point',
      coordinates: [lng, lat],
    };

    const newLostPet = this.lostPetRepository.create({
      ...restData,
      location,
    });

    return await this.lostPetRepository.save(newLostPet);
  }

  findAll() {
    return this.lostPetRepository.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} lostPet`;
  }

  update(id: number, updateLostPetDto: UpdateLostPetDto) {
    return `This action updates a #${id} lostPet`;
  }

  remove(id: number) {
    return `This action removes a #${id} lostPet`;
  }
}