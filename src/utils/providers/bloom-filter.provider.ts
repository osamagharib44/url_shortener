import { Injectable } from '@nestjs/common';
import { BloomFilter } from 'bloom-filters';

@Injectable()
export class BloomFilterProvider {
  private filter: BloomFilter;

  constructor() {
    // Expected items: 1,000,000
    // False positive rate: 1%
    this.filter = new BloomFilter(1_000_000, 7);
  }

  has(item: string): boolean {
    return this.filter.has(item);
  }

  add(item: string): void {
    this.filter.add(item);
  }
}
