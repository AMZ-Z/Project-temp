import { Body, Controller, Post } from '@nestjs/common';
import { CreateSaleDto } from './sale.dto';
import { SaleService } from './sale.service';
import { CreateSaleModel } from './sale.model';

@Controller('sales')
export class SaleController {
  constructor(private readonly service: SaleService) {}

  @Post()
  create(@Body() dto: CreateSaleDto) {
    const payload: CreateSaleModel = {
      clientId: dto.clientId,
      bookId: dto.bookId,
      purchasedAt: new Date(dto.purchasedAt),
    };
    return this.service.createSale(payload);
  }
}
