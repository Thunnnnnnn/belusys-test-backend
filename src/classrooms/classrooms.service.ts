import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { IsNull, Raw, Repository } from "typeorm";
import { Classroom } from "./entity/classrooms.entity.js";
import { CreateClassroomDto } from "./dto/create_classroom.dto.js";
import { UpdateClassroomDto } from "./dto/update_classroom.dto.js";

@Injectable()
export class ClassroomsService {
    @InjectRepository(Classroom) private readonly classroomRepository: Repository<Classroom>;

    async getAllClassrooms(limit?: string, page?: string, search?: string): Promise<{ data: Classroom[], total: number }> {
        const take = limit ? parseInt(limit, 10) : undefined;
        const skip = page && limit ? (parseInt(page, 10) - 1) * parseInt(limit, 10) : undefined;
        const searchPattern = search && `%${search.replace(/[!%_]/g, '!$&')}%`;
        const containsSearch = () => Raw(
            (column) => `${column} LIKE :search ESCAPE '!'`,
            { search: searchPattern },
        );

        const result = await this.classroomRepository.find({
            where: searchPattern
                ? [
                    { deleted_at: IsNull(), room_no: containsSearch() },
                    { deleted_at: IsNull(), room_name: containsSearch() },
                    { deleted_at: IsNull(), homeroom_teacher: { first_name: containsSearch() } },
                    { deleted_at: IsNull(), homeroom_teacher: { last_name: containsSearch() } },
                ]
                : { deleted_at: IsNull() },
            relations: { grade_level: true, homeroom_teacher: true },
            order: { id: 'ASC' },
            take,
            skip,
        });

        const total = await this.classroomRepository.count({
            where: searchPattern
                ? [
                    { deleted_at: IsNull(), room_no: containsSearch() },
                    { deleted_at: IsNull(), room_name: containsSearch() },
                    { deleted_at: IsNull(), homeroom_teacher: { first_name: containsSearch() } },
                    { deleted_at: IsNull(), homeroom_teacher: { last_name: containsSearch() } },
                ]
                : { deleted_at: IsNull() },
        });

        return { data: result, total };
    }

    async getClassroomById(id: number): Promise<Classroom | null> {
        const result = await this.classroomRepository.findOne({
            where: { id },
            relations: { grade_level: true, homeroom_teacher: true },
        });

        return result;
    }

    async createClassroom(classroom: CreateClassroomDto): Promise<Classroom> {
        const newClassroom = this.classroomRepository.create(classroom);
        const result = await this.classroomRepository.save(newClassroom);
        return result;
    }

    async updateClassroom(id: number, classroom: UpdateClassroomDto): Promise<Classroom> {
        const existingClassroom = await this.classroomRepository.findOne({ where: { id } });
        if (!existingClassroom) {
            throw new BadRequestException(`Classroom with id ${id} not found`);
        }
        const updatedClassroom = this.classroomRepository.merge(existingClassroom, classroom);
        const result = await this.classroomRepository.save(updatedClassroom);
        return result;
    }

    async deleteClassroom(id: number): Promise<boolean> {
        const existingClassroom = await this.classroomRepository.findOne({ where: { id } });
        if (!existingClassroom) {
            throw new BadRequestException(`Classroom with id ${id} not found`);
        }
        const result = await this.classroomRepository.softDelete(id);
        return result.affected !== 0;
    }
}