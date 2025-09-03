import { Module } from '@nestjs/common';
import { ShortenerController } from './shortener.controller';
import { ShortenerService } from './shortener.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Url } from './entity/url.entity';
import { BloomFilterProvider } from 'src/utils/providers/bloom-filter.provider';
import { AllowlistModule } from 'src/allow-list/allow-list.module';
import { AnalyticsModule } from 'src/analytics/analytics.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Url]),
    AllowlistModule,
    AnalyticsModule,
  ],
  controllers: [ShortenerController],
  providers: [ShortenerService, BloomFilterProvider],
})
export class ShortenerModule {}
