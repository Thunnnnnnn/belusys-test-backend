import { Module } from '@nestjs/common';
import { GendersController } from './genders.controller.js';
import { GendersService } from './genders.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Gender } from '../genders/entity/genders.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([Gender])],
    controllers: [GendersController],
    providers: [GendersService],
})
export class GendersModule { }
