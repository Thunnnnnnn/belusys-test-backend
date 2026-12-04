import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Gender } from "./entity/genders.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class GendersService {
    @InjectRepository(Gender) private readonly genderRepository: Repository<Gender>;

    async findAll(): Promise<Gender[]> {
        const result = await this.genderRepository.find({
            where: {
                is_active: true
            }
        });
        return result;
    }
}