import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { StudentsService } from './students.service.js';
import { Student } from './entity/students.entity.js';
import { CreateStudentDto } from './dto/create_student.dto.js';
import { UpdateStudentDto } from './dto/update_student.dto.js';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getAllStudents(
    @Query('limit') limit?: string,
    @Query('page') page?: string,
    @Query('search') search?: string,
  ): Promise<{ data: Student[]; total: number }> {
    return this.studentsService.getAllStudents(limit, page, search);
  }

  @Get(':id')
  getStudentById(@Param('id') id: number): Promise<Student | null> {
    return this.studentsService.getStudentById(id);
  }

  @Post()
  createStudent(@Body() student: CreateStudentDto): Promise<Student> {
    return this.studentsService.createStudent(student);
  }

  @Put(':id')
  updateStudent(
    @Param('id') id: number,
    @Body() student: UpdateStudentDto,
  ): Promise<Student> {
    return this.studentsService.updateStudent(id, student);
  }

  @Delete(':id')
  deleteStudent(@Param('id') id: number): Promise<boolean> {
    return this.studentsService.deleteStudent(id);
  }
}