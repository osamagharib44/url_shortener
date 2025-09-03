import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Analytics } from './analytics.entity';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './entity/analytics.service';

@Module({
  imports: [SequelizeModule.forFeature([Analytics])],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
