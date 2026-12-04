import { Column, Entity, JoinTable, PrimaryGeneratedColumn } from 'typeorm';
import { Gender } from '../../genders/entity/genders.entity.js'; 
import { GradeLevel } from '../../grade_levels/entity/grade-levels.entity.js';
import { Prefix } from '../../prefixes/entity/prefixes.entity.js';

@Entity('students')
export class Student {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    studentCode!: string;

    @Column({ type: 'int' })
    prefixId!: number;

    @JoinTable()
    prefix!: Prefix;

    @Column({ type: 'varchar', length: 255 })
    firstName!: string;

    @Column({ type: 'varchar', length: 255 })
    lastName!: string;

    @Column({ type: 'int' })
    genderId!: number;

    @JoinTable()
    gender!: Gender;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    birthDate!: Date;

    @Column({ type: 'int' })
    gradeLevelId!: number;

    @JoinTable()
    gradeLevel!: GradeLevel;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    createdAt!: Date;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    updatedAt!: Date;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    deletedAt!: Date;
}