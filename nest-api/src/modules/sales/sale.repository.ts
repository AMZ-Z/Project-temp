import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaleEntity } from './sale.entity';
import { CreateSaleModel, SaleModel } from './sale.model';

@Injectable()
export class SaleRepository {
  constructor(
    @InjectRepository(SaleEntity)
    private readonly repo: Repository<SaleEntity>,
  ) {}

  public async createSale(input: CreateSaleModel): Promise<SaleModel> {
    const entity = this.repo.create({ ...input, purchasedAt: new Date(input.purchasedAt) });
    const saved = await this.repo.save(entity);
    return saved;
  }
}
