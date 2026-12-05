import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { GradeLevel } from "./entity/grade_levels.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class GradeLevelsService {
    @InjectRepository(GradeLevel) private readonly gradeLevelRepository: Repository<GradeLevel>;

    async findAll(): Promise<GradeLevel[]> {
        const result = await this.gradeLevelRepository.find({
            order: {
                sort_order: 'ASC'
            }
        });
        return result;
    }
}