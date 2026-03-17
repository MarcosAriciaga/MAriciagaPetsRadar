import { IsString, IsNotEmpty, IsNumber, IsEmail, Min, Max, IsOptional, IsDateString } from 'class-validator';

export class CreateLostPetDto {
    @IsString() @IsNotEmpty()
    name: string;

    @IsString() @IsNotEmpty()
    species: string;

    @IsString() @IsOptional()
    breed?: string;

    @IsString() @IsNotEmpty()
    color: string;

    @IsString() @IsNotEmpty()
    size: string;

    @IsString() @IsNotEmpty()
    description: string;

    @IsString() @IsOptional()
    photo_url?: string;

    @IsString() @IsNotEmpty()
    owner_name: string;

    @IsEmail() @IsNotEmpty()
    owner_email: string;

    @IsString() @IsNotEmpty()
    owner_phone: string;

    @IsString() @IsNotEmpty()
    address: string;

    @IsDateString() @IsNotEmpty()
    lost_date: string;

    // Recibimos latitud y longitud por separado
    @IsNumber() @Min(-90) @Max(90)
    lat: number;

    @IsNumber() @Min(-180) @Max(180)
    lng: number;
}