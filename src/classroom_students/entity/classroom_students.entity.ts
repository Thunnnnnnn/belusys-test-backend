import { Column, Entity, JoinTable, PrimaryGeneratedColumn } from 'typeorm';
import { Student } from '../../students/entity/students.entity.js';

@Entity('classroom_students')
export class ClassroomStudent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  classroomId!: number;

  @Column({ type: 'int' })
  studentId!: number;

  @JoinTable()
  student!: Student;

  @Column({ type: 'int' })
  academicYear!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  addedAt!: Date;

  @Column({ type: 'datetime' })
  deletedAt!: Date;
}