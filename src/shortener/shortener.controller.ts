import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { ShortenerService } from './shortener.service';
import { createShortUrlDto } from './dto/url.dto';
import { Url } from './entity/url.entity';
import { SkipThrottle } from '@nestjs/throttler';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiSecurity,
} from '@nestjs/swagger';
import { Public } from 'src/utils/decorators/public.decorator';
import { AnalyticsService } from './analytics.service';
import { Analytics } from './entity/analytics.entity';

@ApiTags('urls')
@Controller('')
export class ShortenerController {
  constructor(
    private readonly shortenerService: ShortenerService,
    private readonly analyticsService: AnalyticsService,
  ) {}

  @Public()
  @Get('resolve/:short')
  @ApiOperation({ summary: 'Resolve a short URL to its original URL' })
  @ApiResponse({ status: 200, description: 'The original URL' })
  @ApiResponse({ status: 404, description: 'Short URL not found' })
  async resolve(@Param('short') shortCode: string, @Req() req): Promise<Url> {
    const url = await this.shortenerService.resolve(shortCode);

    this.analyticsService.recordHit({
      shortCode: shortCode,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      referrer: req.headers['referer'] || '',
    });

    return url;
  }

  @SkipThrottle()
  @Post('shorten')
  @ApiOperation({ summary: 'Create a new short URL' })
  @ApiResponse({ status: 201, description: 'The newly created short URL' })
  @ApiResponse({ status: 400, description: 'Invalid URL provided' })
  @ApiSecurity('api-key')
  async shorten(@Body() dto: createShortUrlDto): Promise<Url> {
    return this.shortenerService.shorten(dto);
  }

  @SkipThrottle()
  @Get('analysis/:short')
  @ApiOperation({ summary: 'Get recent analytics for short code' })
  @ApiResponse({ status: 200, description: 'The recent analytics of the code' })
  @ApiResponse({ status: 404, description: 'Short URL not found' })
  @ApiSecurity('api-key')
  async getAnalytics(@Param('short') shortCode: string): Promise<Analytics[]> {
    await this.shortenerService.resolve(shortCode);
    return this.analyticsService.getRecentHits(shortCode);
  }

  @SkipThrottle()
  @Get('analysis/:short/hits')
  @ApiOperation({ summary: 'Get resolve hits count for short code' })
  @ApiResponse({ status: 200, description: 'The hit counts of the code' })
  @ApiResponse({ status: 404, description: 'Short URL not found' })
  @ApiSecurity('api-key')
  async getHitCount(@Param('short') shortCode: string): Promise<number> {
    await this.shortenerService.resolve(shortCode);
    return this.analyticsService.getHits(shortCode);
  }
}
