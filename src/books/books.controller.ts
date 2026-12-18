// import {
//   BadRequestException, Body, Controller, Delete, Get, HttpCode,
//   Param, ParseIntPipe, Patch, Post, Query,
// } from '@nestjs/common';
// import { BooksService } from './books.service.js';
// import { CreateBookDto } from './dto/create-book.dto.js';
// import { UpdateBookDto } from './dto/update-book.dto.js';
 
// const MAX_LIMIT = 50;
 
// @Controller({ path: 'books', version: '1' })
// export class BooksController {
//   constructor(private readonly booksService: BooksService) {}
 
//   @Get()
//   findAll(
//     @Query('category') category?: string,
//     @Query('page') page = '1',
//     @Query('limit') limit = '10',
//   ) {
//     const pageNumber = Number(page);
//     const limitNumber = Number(limit);
//     if (!Number.isInteger(pageNumber) || pageNumber < 1) {
//       throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
//     }
//     if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
//       throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
//     }
//     return this.booksService.findAll(category, pageNumber, limitNumber);
//   }
 
//   @Get('search')
//   search(@Query('q') q?: string) {
//     if (!q || q.trim() === '') {
//       throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
//     }
//     return { data: this.booksService.search(q) };
//   }
 
//   @Get(':id')
//   findOne(@Param('id', ParseIntPipe) id: number) {
//     return this.booksService.findOne(id);
//   }
 
//   @Post()
//   create(@Body() dto: CreateBookDto) {
//     return this.booksService.create(dto);
//   }
 
//   @Patch(':id')
//   update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto) {
//     return this.booksService.update(id, dto);
//   }
 
//   @Delete(':id')
//   @HttpCode(204)
//   remove(@Param('id', ParseIntPipe) id: number): void {
//     this.booksService.remove(id);
//   }
// }

import {

Controller,

Get,

Post,

Patch,

Delete,

Param,

Query,

Body,

ParseIntPipe,

HttpCode,

} from '@nestjs/common';

import { BooksService } from './books.service.js';

import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

import {

CreateBookSchema,

UpdateBookSchema,

QueryBooksSchema,

SearchBooksSchema,

type CreateBookDto,

type UpdateBookDto,

type QueryBooksDto,

type SearchBooksDto,

} from './schemas/book.schema.js';

@Controller({ path: 'books', version: '1' })

export class BooksController {

constructor(private readonly booksService: BooksService) {}

@Get()

findAll(

@Query(new ZodValidationPipe(QueryBooksSchema)) query: QueryBooksDto,

) {

return this.booksService.findAll(query.category, query.page, query.limit);

}

@Get('search')

search(

@Query(new ZodValidationPipe(SearchBooksSchema)) query: SearchBooksDto,

) {

return { data: this.booksService.search(query.q) };

}

@Get(':id')

findOne(@Param('id', ParseIntPipe) id: number) {

return this.booksService.findOne(id);

}

@Post()

create(@Body(new ZodValidationPipe(CreateBookSchema)) dto: CreateBookDto) {

return this.booksService.create(dto);

}

@Patch(':id')

update(

@Param('id', ParseIntPipe) id: number,

@Body(new ZodValidationPipe(UpdateBookSchema)) dto: UpdateBookDto,

) {

return this.booksService.update(id, dto);

}

@Delete(':id')

@HttpCode(204)

remove(@Param('id', ParseIntPipe) id: number): void {

this.booksService.remove(id);

}

}