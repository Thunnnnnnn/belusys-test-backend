import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Prefix } from "./entity/prefixes.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class PrefixesService {
    @InjectRepository(Prefix) private readonly prefixRepository: Repository<Prefix>;

    async findAll(): Promise<Prefix[]> {
        const result = await this.prefixRepository.find({
            where: {
                is_active: true
            },
            relations: {
                gender: true
            }
        });
        return result;
    }
}