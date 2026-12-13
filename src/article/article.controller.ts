import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ArticleService } from './article.service.js';
import { CreateArticleDto } from './dto/create-article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';
import { ApiBearerAuth, ApiForbiddenResponse, ApiInternalServerErrorResponse } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../common/guard/roles.guard.js';
import { Roles } from '../common/decorators/role.decorator.js';
import { UserRole } from '../shared/enums/user.enum.js';

@Controller('article')
@ApiBearerAuth('JWT-auth')
@ApiInternalServerErrorResponse({description: "Internal server error"})
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.USER)
  create(@Body() createArticleDto: CreateArticleDto) {
    return this.articleService.create(createArticleDto);
  }

  @Get()
  findAll() {
    return this.articleService.findAll();
  }

  @Get(':id')
    @ApiForbiddenResponse({ description: "Article topilmadi" })
  findOne(@Param('id') id: string) {
    return this.articleService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
    @ApiForbiddenResponse({ description: "Article topilmadi" })
  update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
    return this.articleService.update(+id, updateArticleDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @ApiForbiddenResponse({ description: "Article topilmadi" })
  remove(@Param('id') id: string) {
    return this.articleService.remove(+id);
  }
}
