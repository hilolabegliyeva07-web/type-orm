import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './entities/article.entity.js';
import { CreateArticleDto } from './dto/create-article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepo: Repository<Article>,
  ) {}

  async create(createArticleDto: CreateArticleDto) {
    const article = this.articleRepo.create({...createArticleDto});
    return await this.articleRepo.save(article);
  }

  findAll() {
    return this.articleRepo.find();
  }

  async findOne(id: number) {
    const article = await this.articleRepo.findOneBy({ id });
    if (!article) throw new NotFoundException('Article topilmadi');
    return article;
  }

  async update(id: number, updateArticleDto: UpdateArticleDto) {
    const article = await this.findOne(id);
    Object.assign(article, updateArticleDto);
    return this.articleRepo.save(article);
  }

  async remove(id: number) {
    const article = await this.findOne(id);
    await this.articleRepo.remove(article);
    return { message: "Article o'chirildi" };
  }
}