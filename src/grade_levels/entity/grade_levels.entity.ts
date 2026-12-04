import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('grade_levels')
export class GradeLevel {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  code!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255 })
  full_name!: string;

  @Column({ type: 'varchar', length: 255, default: 'PRIMARY' })
  stage!: string;

  @Column({ type: 'int' })
  sort_order!: number;
}