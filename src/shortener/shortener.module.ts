import { Module } from '@nestjs/common';
import { ShortenerController } from './shortener.controller';
import { ShortenerService } from './shortener.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Url } from './entity/url.entity';
import { BloomFilterProvider } from 'src/utils/providers/bloom-filter.provider';

@Module({
  imports: [SequelizeModule.forFeature([Url])],
  controllers: [ShortenerController],
  providers: [ShortenerService, BloomFilterProvider]
})
export class ShortenerModule {}
