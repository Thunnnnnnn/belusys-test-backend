import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Prefix } from '../../prefixes/entity/prefixes.entity.js';

@Entity('teachers')
export class Teacher {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    teacherCode!: string;

    @Column({ type: 'int' })
    prefixId!: number;

    @ManyToOne(() => Prefix)
    @JoinColumn({ name: 'prefix_id' })
    prefix!: Prefix;

    @Column({ type: 'varchar', length: 255 })
    firstName!: string;

    @Column({ type: 'varchar', length: 255 })
    lastName!: string;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    createdAt!: Date;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    updatedAt!: Date;

    @Column({ type: 'date', default: () => 'CURRENT_TIMESTAMP' })
    deletedAt!: Date;
}