import { Column, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { GradeLevel } from '../../grade_levels/entity/grade_levels.entity.js';
import { Teacher } from '../../teachers/entity/teachers.entity.js';

@Entity('classrooms')
export class Classroom {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  room_no!: string;

  @Column({ type: 'varchar', length: 255 })
  room_name!: string;

  @Column({ type: 'int' })
  academic_year!: number;

  @Column({ type: 'int' })
  grade_level_id!: number;

  @ManyToOne(() => GradeLevel)
  @JoinColumn({ name: 'grade_level_id' })
  grade_level!: GradeLevel;

  @Column({ type: 'int' })
  homeroom_teacher_id!: number;

  @ManyToOne(() => Teacher)
  @JoinColumn({ name: 'homeroom_teacher_id' })
  homeroom_teacher!: Teacher;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  updated_at!: Date;

  @DeleteDateColumn({ type: 'datetime', nullable: true })
  deleted_at!: Date | null;
}
