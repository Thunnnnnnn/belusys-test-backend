import { Controller, Get } from '@nestjs/common';
import { GendersService } from './genders.service.js';
import { Gender } from './entity/genders.entity.js';

@Controller('genders')
export class GendersController {
    constructor(private readonly gendersService: GendersService) { }

    @Get()
    async findAll(): Promise<Gender[]> {
        return this.gendersService.findAll();
    }
}
