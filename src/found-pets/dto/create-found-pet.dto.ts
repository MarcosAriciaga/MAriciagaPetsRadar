import { IsString, IsNotEmpty, IsNumber, IsEmail, Min, Max, IsOptional, IsDateString } from 'class-validator';

export class CreateFoundPetDto {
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
    finder_name: string;

    @IsEmail() @IsNotEmpty()
    finder_email: string;

    @IsString() @IsNotEmpty()
    finder_phone: string;

    @IsString() @IsNotEmpty()
    address: string;

    @IsDateString() @IsNotEmpty()
    found_date: string;

    @IsNumber() @Min(-90) @Max(90)
    lat: number;

    @IsNumber() @Min(-180) @Max(180)
    lng: number;
}