import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Teacher } from "./entity/teachers.entity.js";
import { Repository, IsNull } from "typeorm";

@Injectable()
export class TeachersService {
    @InjectRepository(Teacher) private readonly teacherRepository: Repository<Teacher>;

    async findAll(): Promise<Teacher[]> {
        const result = await this.teacherRepository.find({
            where: {
                deleted_at: IsNull()
            }
        });
        return result;
    }
}