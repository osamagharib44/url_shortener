import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Url } from './entity/url.entity';
import { createShortUrlDto } from './dto/url.dto';
import { randomBytes } from 'crypto';
import { BloomFilterProvider } from 'src/utils/providers/bloom-filter.provider';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { AllowlistService } from 'src/allow-list/allow-list.service';

@Injectable()
export class ShortenerService implements OnModuleInit {
  private readonly logger = new Logger(ShortenerService.name);
  constructor(
    @InjectModel(Url) private readonly urlRepo: typeof Url,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private allowlistService: AllowlistService,
    private readonly bloomFilter: BloomFilterProvider,
  ) {}

  //init
  async onModuleInit() {
    const urls = await this.urlRepo.findAll({ attributes: ['short_code'] });
    urls.forEach((url) => {
      this.bloomFilter.add(url.short_code);
    });
    this.logger.log(`Initialized bloom filter with ${urls.length} URLs`);
  }

  // private methods
  private async generateShortCode(maxRetries = 5): Promise<string> {
    for (let i = 0; i < maxRetries; i++) {
      const code = randomBytes(4)
        .toString('base64url')
        .slice(0, 6)
        .toLowerCase();
      const exists = await this.findByShort(code);
      if (!exists) return code;
    }

    throw new Error(
      'Failed to generate a unique short code after several attempts',
    );
  }

  private async findByShort(short_code: string): Promise<Url | null> {
    if (!this.bloomFilter.has(short_code)) return null;

    const cached = await this.cacheManager.get<Url>(short_code);
    if (cached) return cached;

    const url = await this.urlRepo.findOne({ where: { short_code } });
    if (url) {
      await this.cacheManager.set(short_code, url.toJSON(), 60 * 60 * 5);
    }
    return url;
  }

  // public methods
  async shorten(dto: createShortUrlDto) {
    const { long_url } = dto;
    
    //validate URL
    let urlObj: URL;
    try {
      urlObj = new URL(long_url);
    } catch {
      throw new BadRequestException('Invalid URL format');
    }

    // Check if the domain is allowed
    const domain = urlObj.hostname.toLowerCase().replace(/^www\./, '');
    const isAllowed = await this.allowlistService.isAllowed(domain);
    if (!isAllowed) {
      throw new BadRequestException(`Domain "${domain}" is not allowed.`);
    }

    // create short
    const short_code = await this.generateShortCode();
    const url = await this.urlRepo.create({ long_url, short_code });
    this.bloomFilter.add(short_code);
    return url;
  }

  async resolve(short_code: string): Promise<Url> {
    const data = await this.findByShort(short_code);
    if (!data) {
      throw new NotFoundException(`Short code not found: ${short_code}`);
    }
    return data;
  }
}
