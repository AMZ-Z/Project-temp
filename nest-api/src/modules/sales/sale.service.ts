import { Injectable } from '@nestjs/common';
import { CreateSaleModel, SaleModel } from './sale.model';
import { SaleRepository } from './sale.repository';

@Injectable()
export class SaleService {
  constructor(private readonly repo: SaleRepository) {}

  public async createSale(input: CreateSaleModel): Promise<SaleModel> {
    return this.repo.createSale(input);
  }
}
