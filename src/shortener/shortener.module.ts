import { Module } from '@nestjs/common';
import { ShortenerController } from './shortener.controller';
import { ShortenerService } from './shortener.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Url } from './entity/url.entity';

@Module({
  imports: [SequelizeModule.forFeature([Url])],
  controllers: [ShortenerController],
  providers: [ShortenerService]
})
export class ShortenerModule {}
