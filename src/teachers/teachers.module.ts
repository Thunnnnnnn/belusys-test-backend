import { Module } from '@nestjs/common';
import { TeachersController } from './teachers.controller.js';
import { TeachersService } from './teachers.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Teacher } from './entity/teachers.entity.js';
import { Gender } from '../genders/entity/genders.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([Teacher, Gender])],
    controllers: [TeachersController],
    providers: [TeachersService],
})
export class TeachersModule { }
