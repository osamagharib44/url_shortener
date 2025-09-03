// analytics.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Analytics } from './entity/analytics.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectModel(Analytics)
    private analyticsModel: typeof Analytics,
  ) {}

  async recordHit(data: Partial<Analytics>) {
    try {
      return await this.analyticsModel.create(data);
    } catch (err) {
      console.error('Analytics logging failed:', err);
    }
  }

  async getHits(shortCode: string) {
    return this.analyticsModel.count({ where: { shortCode } });
  }

  async getRecentHits(shortCode: string, limit = 10) {
    return this.analyticsModel.findAll({
      where: { shortCode },
      order: [['resolvedAt', 'DESC']],
      limit,
    });
  }
}
