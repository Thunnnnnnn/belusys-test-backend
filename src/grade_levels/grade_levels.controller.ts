import { Controller, Get } from '@nestjs/common';
import { GradeLevelsService } from './grade_levels.service.js';
import { GradeLevel } from './entity/grade_levels.entity.js';

@Controller('grade-levels')
export class GradeLevelsController {
    constructor(private readonly gradeLevelsService: GradeLevelsService) { }

    @Get()
    async findAll(): Promise<GradeLevel[]> {
        return this.gradeLevelsService.findAll();
    }
}
