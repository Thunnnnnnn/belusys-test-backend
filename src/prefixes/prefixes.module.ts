import { Module } from '@nestjs/common';
import { PrefixesController } from './prefixes.controller.js';
import { PrefixesService } from './prefixes.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prefix } from './entity/prefixes.entity.js';
import { Gender } from '../genders/entity/genders.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([Prefix, Gender])],
    controllers: [PrefixesController],
    providers: [PrefixesService],
})
export class PrefixesModule { }
