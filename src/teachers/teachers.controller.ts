import { Controller, Get } from '@nestjs/common';
import { TeachersService } from './teachers.service.js';
import { Teacher } from './entity/teachers.entity.js';

@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Get()
  async findAll(): Promise<Teacher[]> {
    return this.teachersService.findAll();
  }
}
