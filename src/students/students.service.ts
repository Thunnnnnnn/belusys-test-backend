import { Injectable } from '@nestjs/common';
import { Student } from './entity/students.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create_student.dto.js';
import { UpdateStudentDto } from './dto/update_student.dto.js';

@Injectable()
export class StudentsService {
    @InjectRepository(Student) private readonly studentRepository: Repository<Student>;

    async getAllStudents(limit?: string, page?: string): Promise<Student[]> {
        const take = limit ? parseInt(limit, 10) : undefined;
        const skip = page && limit ? (parseInt(page, 10) - 1) * parseInt(limit, 10) : undefined;

        const result = await this.studentRepository.find({
            where: {
                deleted_at: IsNull()
            },
            relations: { gender: true, prefix: true, grade_level: true },
            order: { id: 'ASC' },
            take,
            skip,
        });

        return result;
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
            throw new Error(`Student with id ${id} not found`);
        }
        const updatedStudent = this.studentRepository.merge(existingStudent, student);
        const result = await this.studentRepository.save(updatedStudent);
        return result;
    }

    async deleteStudent(id: number): Promise<boolean> {
        const existingStudent = await this.studentRepository.findOne({ where: { id } });
        if (!existingStudent) {
            throw new Error(`Student with id ${id} not found`);
        }
        const result = await this.studentRepository.softDelete(id);
        return result.affected !== 0;
    }
}
