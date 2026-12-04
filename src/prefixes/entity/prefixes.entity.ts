import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Gender } from '../../genders/entity/genders.entity.js'; 

@Entity('master_prefix')
export class Prefix {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    name!: string;

    @Column({ type: 'varchar', length: 255 })
    short_name!: string;

    @Column({ type: 'int' })
    gender_id!: number;

    @ManyToOne(() => Gender)
    @JoinColumn({ name: 'gender_id' })
    gender!: Gender;

    @Column({ type: 'int' })
    sort_order!: number;

    @Column({ type: 'int', default: 1 })
    is_active!: number;

}