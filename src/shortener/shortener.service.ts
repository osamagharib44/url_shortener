import { Inject, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Url } from './entity/url.entity';
import { createShortUrlDto } from './dto/url.dto';
import { randomBytes } from 'crypto';
import { BloomFilterProvider } from 'src/utils/providers/bloom-filter.provider';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class ShortenerService implements OnModuleInit {
  constructor(
    @InjectModel(Url) private readonly urlRepo: typeof Url,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private readonly bloomFilter: BloomFilterProvider,
  ) {}

  //init
  async onModuleInit() {
    const urls = await this.urlRepo.findAll({ attributes: ['short_code'] });
    urls.forEach((url) => {
      this.bloomFilter.add(url.short_code)
    });
    console.log("Initialized the bloom filter")
  }

  // private methods
  private async generateShortCode(): Promise<string> {
    let code = ""
    let exists: Url;
    do {
      code = randomBytes(4)
      .toString('base64url')
      .slice(0, 6)
      .toLowerCase();
      
      exists = await this.findByShort(code);
    } while(exists)
    
    return code;
  }

  private async findByShort(short_code: string): Promise<Url> {
    if (!this.bloomFilter.has(short_code)){
      return null;
    }
    const cachedRes = this.cacheManager.get<Url>(short_code)
    if (cachedRes){
      return cachedRes
    }
    return await this.urlRepo.findByPk(short_code);
  }

  // public methods
  async shorten(dto: createShortUrlDto) {
    const { long_url } = dto;
    const short_code = await this.generateShortCode();
    const url = await this.urlRepo.create({ long_url, short_code });
    return url;
  }

  async resolve(short_code: string): Promise<Url> {
    const data = await this.findByShort(short_code);
    if (!data) {
      throw new NotFoundException(`Short code not found: ${short_code}`);
    }
    this.cacheManager.set(short_code, data)
    return data;
  }
}
