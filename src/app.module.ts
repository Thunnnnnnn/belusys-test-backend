import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { databaseConfig } from './database.config.js';
import { Student } from './students/entity/students.entity.js';
import { Teacher } from './teachers/entity/teachers.entity.js';
import { Prefix } from './prefixes/entity/prefixes.entity.js';
import { Gender } from './genders/entity/genders.entity.js'; 
import { GradeLevel } from './grade_levels/entity/grade-levels.entity.js';
import { Classroom } from './classrooms/entity/classrooms.entity.js'; 
import { ClassroomStudent } from './classroom_students/entity/classroom_students.entity.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: databaseConfig,
    }),
    TypeOrmModule.forFeature([Student, Teacher, Prefix, Gender, GradeLevel, Classroom, ClassroomStudent]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
