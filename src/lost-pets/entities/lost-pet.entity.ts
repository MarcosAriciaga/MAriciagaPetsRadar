import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import type { Point } from 'geojson';

@Entity('lost_pets')
export class LostPet {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar' })
    name: string;

    @Column({ type: 'varchar' })
    species: string;

    @Column({ type: 'varchar' })
    breed: string;

    @Column({ type: 'varchar' })
    color: string;

    @Column({ type: 'varchar' })
    size: string;

    @Column({ type: 'text' })
    description: string;

    @Column({ type: 'varchar', nullable: true })
    photo_url: string;

    @Column({ type: 'varchar' })
    owner_name: string;

    @Column({ type: 'varchar' })
    owner_email: string;

    @Column({ type: 'varchar' })
    owner_phone: string;

    // Esta configuración es vital para PostGIS
    @Index({ spatial: true })
    @Column({
        type: 'geometry',
        spatialFeatureType: 'Point',
        srid: 4326,
    })
    location: Point;

    @Column({ type: 'varchar' })
    address: string;

    @Column({ type: 'timestamp' })
    lost_date: Date;

    @Column({ type: 'boolean', default: true })
    is_active: boolean;

    @CreateDateColumn({ type: 'timestamp' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updated_at: Date;
}
