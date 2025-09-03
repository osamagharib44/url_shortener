import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { DomainAllowlist } from './entity/domain-allowlist.entity';

@Injectable()
export class AllowlistService {
  constructor(
    @InjectModel(DomainAllowlist)
    private allowlistModel: typeof DomainAllowlist,
  ) {}

  async isAllowed(domain: string): Promise<boolean> {
    const entry = await this.allowlistModel.findOne({ where: { domain } });
    return !!entry;
  }

  async addDomain(domain: string) {
    const exists = await this.isAllowed(domain);

    if (exists) throw new BadRequestException('Domain already exists');
    return this.allowlistModel.create({ domain });
  }

  async getAllDomains() {
    return this.allowlistModel.findAll({ attributes: ['domain'] });
  }
}
