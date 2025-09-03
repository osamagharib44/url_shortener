import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AllowlistController } from './allow-list.controller';
import { AllowlistService } from './allow-list.service';
import { DomainAllowlist } from './entity/domain-allowlist.entity';


@Module({
  imports: [SequelizeModule.forFeature([DomainAllowlist])],
  controllers: [AllowlistController],
  providers: [AllowlistService],
  exports: [AllowlistService],
})
export class AllowlistModule {}
