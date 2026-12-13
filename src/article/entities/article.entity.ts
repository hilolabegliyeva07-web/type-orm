import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../database/base.entity.js';

@Entity({ name: 'article' })
export class Article extends BaseEntity {
  @Column()
  title!: string;

  @Column()
  content!: string;

  @Column()
  backgroundImage!: string;
}