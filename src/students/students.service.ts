import { BadRequestException, Injectable } from '@nestjs/common';
import { Student } from './entity/students.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Raw, Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create_student.dto.js';
import { UpdateStudentDto } from './dto/update_student.dto.js';

@Injectable()
export class StudentsService {
    @InjectRepository(Student) private readonly studentRepository: Repository<Student>;

    async getAllStudents(limit?: string, page?: string, search?: string): Promise<{ data: Student[]; total: number }> {
        const take = limit ? parseInt(limit, 10) : undefined;
        const skip = page && limit ? (parseInt(page, 10) - 1) * parseInt(limit, 10) : undefined;
        const searchPattern = search && `%${search.replace(/[!%_]/g, '!$&')}%`;
        const containsSearch = () => Raw(
            (column) => `${column} LIKE :search ESCAPE '!'`,
            { search: searchPattern },
        );

        const result = await this.studentRepository.find({
            where:
                searchPattern
                    ? [
                        { deleted_at: IsNull(), first_name: containsSearch() },
                        { deleted_at: IsNull(), last_name: containsSearch() },
                        { deleted_at: IsNull(), student_code: containsSearch() },
                        { deleted_at: IsNull(), grade_level: { full_name: containsSearch() } },
                    ]
                    : { deleted_at: IsNull() }
            ,
            relations: { gender: true, prefix: true, grade_level: true },
            order: { id: 'ASC' },
            take,
            skip,
        });

        const total = await this.studentRepository.count({
            where:
                searchPattern
                    ? [
                        { deleted_at: IsNull(), first_name: containsSearch() },
                        { deleted_at: IsNull(), last_name: containsSearch() },
                        { deleted_at: IsNull(), student_code: containsSearch() },
                        { deleted_at: IsNull(), grade_level: { name: containsSearch() } },
                    ]
                    : { deleted_at: IsNull() }
        });

        return {
            data: result,
            total,
        };
    }

    async getStudentById(id: number): Promise<Student | null> {
        const result = await this.studentRepository.findOne({
            where: { id },
            relations: { gender: true, prefix: true, grade_level: true },
        });

        return result;
    }

    async createStudent(student: CreateStudentDto): Promise<Student> {
        const newStudent = this.studentRepository.create(student);
        const result = await this.studentRepository.save(newStudent);
        return result;
    }

    async updateStudent(id: number, student: UpdateStudentDto): Promise<Student> {
        const existingStudent = await this.studentRepository.findOne({ where: { id } });
        if (!existingStudent) {
            throw new BadRequestException(`Student with id ${id} not found`);
        }
        const updatedStudent = this.studentRepository.merge(existingStudent, student);
        const result = await this.studentRepository.save(updatedStudent);
        return result;
    }

    async deleteStudent(id: number): Promise<boolean> {
        const existingStudent = await this.studentRepository.findOne({ where: { id } });
        if (!existingStudent) {
            throw new BadRequestException(`Student with id ${id} not found`);
        }
        const result = await this.studentRepository.softDelete(id);
        return result.affected !== 0;
    }
}
