import { Module } from '@nestjs/common';
import { ClassroomsController } from './classrooms.controller.js';
import { ClassroomsService } from './classrooms.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Classroom } from './entity/classrooms.entity.js';
import { Teacher } from '../teachers/entity/teachers.entity.js';
import { GradeLevel } from '../grade_levels/entity/grade_levels.entity.js';


@Module({
    imports: [TypeOrmModule.forFeature([Classroom, Teacher, GradeLevel])],
    controllers: [ClassroomsController],
    providers: [ClassroomsService],
})
export class ClassroomsModule { }
