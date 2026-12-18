// src/menus/menus.controller.ts
import {
  Controller, Get, Post, Patch, Delete,
  Param, Query, Body, ParseIntPipe, HttpCode,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
  type CreateMenuDto,
  type UpdateMenuDto,
  type QueryMenusDto,
  type SearchMenusDto,
} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusDto) {
    return this.menusService.findAll(
      {shop:query.shop, maxPrice:query.maxPrice}, query.page, query.limit,
    );
  }

  @Get('search')
  search(@Query(new ZodValidationPipe(SearchMenusSchema)) query: SearchMenusDto) {
    return { data: this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) {
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}