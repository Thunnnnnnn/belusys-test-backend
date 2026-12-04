import { Controller, Get } from '@nestjs/common';
import { PrefixesService } from './prefixes.service.js';
import { Prefix } from './entity/prefixes.entity.js';

@Controller('prefixes')
export class PrefixesController {
  constructor(private readonly prefixesService: PrefixesService) {}

  @Get()
  async findAll(): Promise<Prefix[]> {
    return this.prefixesService.findAll();
  }
}
