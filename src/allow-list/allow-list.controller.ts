// allowlist.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiSecurity,
} from '@nestjs/swagger';
import { AllowlistService } from './allow-list.service';
import { CreateDomainDto } from './dto/domain.dto';

@ApiTags('Domain Allowlist')
@Controller('allow-list')
export class AllowlistController {
  constructor(private readonly allowlistService: AllowlistService) {}

  @Get()
  @ApiOperation({ summary: 'Get all allowed domains' })
  @ApiResponse({ status: 200, description: 'List of allowed domains' })
  @ApiSecurity('api-key')
  async getAllDomains() {
    return this.allowlistService.getAllDomains();
  }

  @Post()
  @ApiOperation({ summary: 'Add a new allowed domain' })
  @ApiResponse({ status: 201, description: 'Domain added successfully' })
  @ApiResponse({ status: 400, description: 'Domain already exists or invalid' })
  @ApiSecurity('api-key')
  async addDomain(@Body() dto: CreateDomainDto) {
    const normalizedDomain = dto.domain.toLowerCase().replace(/^www\./, '');
    return this.allowlistService.addDomain(normalizedDomain);
  }
}
