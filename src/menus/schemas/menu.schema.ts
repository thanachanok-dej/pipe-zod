// src/menus/schemas/menu.schema.ts
import { z } from 'zod';

export const MenuCategorySchema = z.enum(['rice', 'noodle', 'drink', 'dessert']);

const MenuFieldsSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่อเมนู').max(120),
  shop: z.string().trim().min(1, 'ต้องระบุชื่อร้าน').max(60),
  category: MenuCategorySchema,
  price: z.number().int('ราคาต้องเป็นจำนวนเต็ม').min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
});

// กฎข้ามเขตข้อมูล: drink หรือ dessert ต้องมี spicyLevel = 0
const mildCategory = (d: { category?: string; spicyLevel?: number }) =>
  (d.category !== 'drink' && d.category !== 'dessert') ||
  d.spicyLevel === undefined ||
  d.spicyLevel === 0;
const mildCategoryIssue = {
  message: 'เมนูหมวด drink และ dessert ต้องตั้ง spicyLevel เป็น 0 เท่านั้น',
  path: ['spicyLevel'],
};

export const CreateMenuSchema = MenuFieldsSchema.refine(mildCategory, mildCategoryIssue);

export const UpdateMenuSchema = MenuFieldsSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(mildCategory, mildCategoryIssue);

export const QueryMenusSchema = z.object({
  shop: z.string().trim().min(1, 'shop ต้องไม่เป็นค่าว่าง').optional(),
  // ใช้ regex แทน z.coerce เพื่อให้ ?maxPrice= (ว่าง) ถูกปฏิเสธ แต่ ?maxPrice=0 ผ่าน
  maxPrice: z.string()
    .regex(/^\d+$/, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .transform(Number)
    .optional(),
  page: z.coerce.number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce.number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchMenusSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;