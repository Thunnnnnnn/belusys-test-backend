import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { databaseConfig } from './database.config.js';
import { StudentsModule } from './students/students.module.js';
import { ClassroomsModule } from './classrooms/classrooms.module.js';
import { PrefixesModule } from './prefixes/prefixes.module.js';
import { GendersModule } from './genders/genders.module.js';
import { GradeLevelsModule } from './grade_levels/grade_levels.module.js';
import { TeachersModule } from './teachers/teachers.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: databaseConfig,
    }),
    StudentsModule,
    ClassroomsModule,
    PrefixesModule,
    GendersModule,
    GradeLevelsModule,
    TeachersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
