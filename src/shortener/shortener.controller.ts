import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ShortenerService } from './shortener.service';
import { createShortUrlDto } from './dto/url.dto';
import { Url } from './entity/url.entity';
import { SkipThrottle } from '@nestjs/throttler';

@Controller('')
export class ShortenerController {
  constructor(private readonly shortenerService: ShortenerService) {}

  @Get('resolve/:short')
  async resolve(@Param('short') shortCode: string): Promise<Url> {
    return this.shortenerService.resolve(shortCode);
  }

  @SkipThrottle()
  @Post('shorten')
  async shorten(@Body() dto: createShortUrlDto): Promise<Url> {
    return this.shortenerService.shorten(dto);
  }
}
