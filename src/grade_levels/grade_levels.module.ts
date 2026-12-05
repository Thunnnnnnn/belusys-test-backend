import { Module } from '@nestjs/common';
import { GradeLevelsController } from './grade_levels.controller.js';
import { GradeLevelsService } from './grade_levels.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GradeLevel } from './entity/grade_levels.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([GradeLevel])],
    controllers: [GradeLevelsController],
    providers: [GradeLevelsService],
})
export class GradeLevelsModule { }
