import { Module } from '@nestjs/common';
import { ShortenerController } from './shortener.controller';
import { ShortenerService } from './shortener.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Url } from './entity/url.entity';
import { BloomFilterProvider } from 'src/utils/providers/bloom-filter.provider';
import { AnalyticsService } from './analytics.service';
import { Analytics } from './entity/analytics.entity';

@Module({
  imports: [SequelizeModule.forFeature([Url, Analytics])],
  controllers: [ShortenerController],
  providers: [ShortenerService, AnalyticsService, BloomFilterProvider]
})
export class ShortenerModule {}
