import { Column, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Prefix } from '../../prefixes/entity/prefixes.entity.js';

@Entity('teachers')
export class Teacher {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    teacher_code!: string;

    @Column({ type: 'int' })
    prefix_id!: number;

    @ManyToOne(() => Prefix)
    @JoinColumn({ name: 'prefix_id' })
    prefix!: Prefix;

    @Column({ type: 'varchar', length: 255 })
    first_name!: string;

    @Column({ type: 'varchar', length: 255 })
    last_name!: string;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    updated_at!: Date;

    @DeleteDateColumn({ type: 'datetime', nullable: true })
    deleted_at!: Date;
}