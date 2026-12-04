import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Gender } from '../../genders/entity/genders.entity.js'; 
import { GradeLevel } from '../../grade_levels/entity/grade_levels.entity.js';
import { Prefix } from '../../prefixes/entity/prefixes.entity.js';

@Entity('students')
export class Student {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    student_code!: string;

    @Column({ type: 'int' })
    prefix_id!: number;

    @ManyToOne(() => Prefix)
    @JoinColumn({ name: 'prefix_id' })
    prefix!: Prefix;

    @Column({ type: 'varchar', length: 255 })
    first_name!: string;

    @Column({ type: 'varchar', length: 255 })
    last_name!: string;

    @Column({ type: 'int' })
    gender_id!: number;

    @ManyToOne(() => Gender)
    @JoinColumn({ name: 'gender_id' })
    gender!: Gender;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    birth_date!: Date;

    @Column({ type: 'int' })
    grade_level_id!: number;

    @ManyToOne(() => GradeLevel)
    @JoinColumn({ name: 'grade_level_id' })
    grade_level!: GradeLevel;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    updated_at!: Date;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP', nullable: true })
    deleted_at!: Date;
}
