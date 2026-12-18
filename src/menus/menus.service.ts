import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((m) => ({ ...m }));
  private nextId = 11;

  findAll(
    filter: { shop?: string; maxPrice?: number },
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (m) =>
        (filter.shop === undefined || m.shop === filter.shop) &&
        (filter.maxPrice === undefined || m.price <= filter.maxPrice),
    );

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
    return this.items.filter((m) => {
      const text = `${m.name} ${m.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number): Menu {
    const menu = this.items.find((m) => m.id === id);
    if (!menu) {
      throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    return menu;
  }

  create(dto: CreateMenuDto): Menu {
    const menu: Menu = {
      id: this.nextId++,
      name: dto.name,
      shop: dto.shop,
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };
    this.items.push(menu);
    return menu;
  }

  update(id: number, dto: UpdateMenuDto): Menu {
    const menu = this.findOne(id);
    if (dto.name !== undefined) menu.name = dto.name;
    if (dto.shop !== undefined) menu.shop = dto.shop;
    if (dto.category !== undefined) menu.category = dto.category;
    if (dto.price !== undefined) menu.price = dto.price;
    if (dto.spicyLevel !== undefined) menu.spicyLevel = dto.spicyLevel;
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }
}