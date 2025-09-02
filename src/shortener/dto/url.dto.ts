import { IsNotEmpty, IsString } from "class-validator";

export class createShortUrlDto {
    @IsString()
    @IsNotEmpty()
    long_url: string;
  }