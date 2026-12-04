import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Student } from '../../students/entity/students.entity.js';

@Entity('classroom_students')
export class ClassroomStudent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  classroom_id!: number;

  @Column({ type: 'int' })
  student_id!: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'student_id' })
  student!: Student;

  @Column({ type: 'int' })
  academic_year!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  added_at!: Date;

  @Column({ type: 'datetime' })
  deleted_at!: Date;
}