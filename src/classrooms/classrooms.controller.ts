import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ClassroomsService } from './classrooms.service.js';
import { Classroom } from './entity/classrooms.entity.js';
import { CreateClassroomDto } from './dto/create_classroom.dto.js';
import { UpdateClassroomDto } from './dto/update_classroom.dto.js';

@Controller('classrooms')
export class ClassroomsController {
  constructor(private readonly classroomsService: ClassroomsService) { }

  @Get()
  getAllClassrooms(
    @Query('limit') limit?: string,
    @Query('page') page?: string,
    @Query('search') search?: string,
  ): Promise<{ data: Classroom[], total: number }> {
    return this.classroomsService.getAllClassrooms(limit, page, search);
  }

  @Get(':id')
  getClassroomById(@Param('id') id: number): Promise<Classroom | null> {
    return this.classroomsService.getClassroomById(id);
  }

  @Post()
  createClassroom(@Body() classroom: CreateClassroomDto): Promise<Classroom> {
    return this.classroomsService.createClassroom(classroom);
  }

  @Put(':id')
  updateClassroom(
    @Param('id') id: number,
    @Body() classroom: UpdateClassroomDto,
  ): Promise<Classroom> {
    return this.classroomsService.updateClassroom(id, classroom);
  }

  @Delete(':id')
  deleteClassroom(@Param('id') id: number): Promise<boolean> {
    return this.classroomsService.deleteClassroom(id);
  }
}