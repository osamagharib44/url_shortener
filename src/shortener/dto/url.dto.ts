import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class createShortUrlDto {
    @ApiProperty({ description: 'The original URL to be shortened', example: 'https://www.google.com' })
    @IsString()
    @IsNotEmpty()
    long_url: string;
  }