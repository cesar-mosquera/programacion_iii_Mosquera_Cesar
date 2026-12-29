import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { PartsService } from './parts.service';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { AjustarStockDto } from './dto/ajustar-stock.dto';

@Controller('parts')
export class PartsController {
  constructor(private readonly partsService: PartsService) {}

  @Post()
  create(@Body() dto: CreatePartDto) {
    return this.partsService.create(dto);
  }

  @Get()
  findAll() {
    return this.partsService.findAll();
  }

  @Get('stock-bajo')
  findLowStock() {
    return this.partsService.findLowStock();
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.partsService.findBySlug(slug);
  }

  @Get('sku/:sku')
  findBySku(@Param('sku') sku: string) {
    return this.partsService.findBySku(sku);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.partsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePartDto) {
    return this.partsService.update(id, dto);
  }

  @Patch(':id/stock')
  ajustarStock(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AjustarStockDto,
  ) {
    return this.partsService.ajustarStock(id, dto.cantidad);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', ParseUUIDPipe) id: string) {
    return this.partsService.desactivar(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.partsService.remove(id);
  }
}
