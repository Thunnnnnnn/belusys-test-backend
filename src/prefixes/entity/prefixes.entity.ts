import { Column, Entity, JoinTable, PrimaryGeneratedColumn } from 'typeorm';
import { Gender } from '../../genders/entity/genders.entity.js'; 

@Entity('master_prefix')
export class Prefix {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    name!: string;

    @Column({ type: 'varchar', length: 255 })
    shortName!: string;

    @Column({ type: 'int' })
    genderId!: number;

    @JoinTable()
    gender!: Gender;

    @Column({ type: 'int' })
    sortOrder!: number;

    @Column({ type: 'int', default: 1 })
    isActive!: number;

}