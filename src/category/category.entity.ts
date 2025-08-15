import { timestamp } from 'rxjs';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('categories')
export class Category{
    @PrimaryGeneratedColumn()
    category_id: number;
    @Column({name: 'category_name'})
    name: string;
    @Column()
    description: string;
    @Column({ type: 'blob' })
    picture: Buffer;
}