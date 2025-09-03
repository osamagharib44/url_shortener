// dto/create-domain.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateDomainDto {
  @ApiProperty({ example: 'example.com', description: 'Domain to allow' })
  @IsNotEmpty()
  @IsString()
  @Matches(/^[a-z0-9.-]+\.[a-z]{2,}$/i, { message: 'Invalid domain format' })
  domain: string;
}
