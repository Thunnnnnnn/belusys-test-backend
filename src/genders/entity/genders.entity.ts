import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('master_gender')
export class Gender {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  code!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255 })
  name_en!: string;

  @Column({ type: 'int' })
  sort_order!: number;

  @Column({ type: 'boolean', default: true })
  is_active!: boolean;
}
