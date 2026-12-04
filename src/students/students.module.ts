import { Module } from '@nestjs/common';
import { StudentsController } from './students.controller.js';
import { StudentsService } from './students.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './entity/students.entity.js';
import { Gender } from '../genders/entity/genders.entity.js';
import { Prefix } from '../prefixes/entity/prefixes.entity.js';
import { GradeLevel } from '../grade_levels/entity/grade_levels.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([Student, Gender, Prefix, GradeLevel])],
    controllers: [StudentsController],
    providers: [StudentsService],
})
export class StudentsModule { }
