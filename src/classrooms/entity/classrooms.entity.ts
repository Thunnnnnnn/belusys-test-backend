import { Column, Entity, JoinTable, PrimaryGeneratedColumn } from 'typeorm';
import { GradeLevel } from '../../grade_levels/entity/grade-levels.entity.js';
import { Teacher } from '../../teachers/entity/teachers.entity.js';

@Entity('classrooms')
export class Classroom {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  roomNo!: string;

  @Column({ type: 'varchar', length: 255 })
  roomName!: string;

  @Column({ type: 'int' })
  academicYear!: number;

  @Column({ type: 'int' })
  gradeLevelId!: number;

  @JoinTable()
  gradeLevel!: GradeLevel;

  @Column({ type: 'int' })
  homeroomTeacherId!: number;

  @JoinTable()
  homeroomTeacher!: Teacher;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt!: Date;

  @Column({ type: 'datetime' })
  deletedAt!: Date;
}
