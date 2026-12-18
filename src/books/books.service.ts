import { Injectable, NotFoundException } from '@nestjs/common';
import { Book, books } from './books.data.js';
 
@Injectable()
export class BooksService {
  private items: Book[] = [...books];
  private nextId = 11;
 
  findAll(category: string | undefined, page: number, limit: number) {
    const filtered = category
      ? this.items.filter((b) => b.category === category)
      : this.items;
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }
 
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((b) => {
      const text = `${b.title} ${b.author}`.toLowerCase();
      return text.includes(k);
    });
  }
 
  findOne(id: number): Book {
    const book = this.items.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    }
    return book;
  }
 
  create(input: Omit<Book, 'id'>): Book {
    const book: Book = { id: this.nextId++, ...input };
    this.items.push(book);
    return book;
  }
 
  update(id: number, changes: Partial<Omit<Book, 'id'>>): Book {
    const book = this.findOne(id);
    Object.assign(book, changes);
    return book;
  }
 
  remove(id: number): void {
    const book = this.findOne(id);
    this.items.splice(this.items.indexOf(book), 1);
  }
}
