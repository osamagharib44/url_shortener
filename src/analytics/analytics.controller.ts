import { Controller, Get, Param } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiSecurity } from "@nestjs/swagger";
import { SkipThrottle } from "@nestjs/throttler";
import { Analytics } from "./analytics.entity";
import { AnalyticsService } from "./entity/analytics.service";

@ApiTags('analytics')
@Controller('')
export class AnalyticsController {
  constructor(
    private readonly analyticsService: AnalyticsService,
  ) {}


  @SkipThrottle()
  @Get('analysis/:short')
  @ApiOperation({ summary: 'Get recent analytics for short code' })
  @ApiResponse({ status: 200, description: 'The recent analytics of the code' })
  @ApiSecurity('api-key')
  async getAnalytics(@Param('short') shortCode: string): Promise<Analytics[]> {
    return this.analyticsService.getRecentHits(shortCode);
  }

  @SkipThrottle()
  @Get('analysis/:short/hits')
  @ApiOperation({ summary: 'Get resolve hits count for short code' })
  @ApiResponse({ status: 200, description: 'The hit counts of the code' })
  @ApiSecurity('api-key')
  async getHitCount(@Param('short') shortCode: string): Promise<number> {
    return this.analyticsService.getHits(shortCode);
  }
}
