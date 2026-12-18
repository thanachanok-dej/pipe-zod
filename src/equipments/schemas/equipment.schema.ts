// src/equipments/schemas/equipment.schema.ts
import { z } from 'zod';

export const EquipmentTypeSchema = z.enum(['camera', 'laptop', 'sensor', 'projector']);
export const EquipmentStatusSchema = z.enum(['available', 'borrowed', 'repair']);

// ยังไม่ใส่ .refine เพื่อให้เรียก .partial() ต่อได้
const EquipmentFieldsSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int('ราคาเช่าต้องเป็นจำนวนเต็ม')
    .min(0, 'ราคาเช่าต้องไม่ติดลบ').max(5000),
  year: z.number().int().min(2550).max(2569),
});

// กฎข้ามเขตข้อมูล: status เป็น 'repair' ต้องมี pricePerDay = 0
const repairIsFree = (d: { status?: string; pricePerDay?: number }) =>
  d.status !== 'repair' || d.pricePerDay === undefined || d.pricePerDay === 0;
const repairIsFreeIssue = {
  message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องตั้ง pricePerDay เป็น 0 เท่านั้น',
  path: ['pricePerDay'],
};

export const CreateEquipmentSchema = EquipmentFieldsSchema
  .refine(repairIsFree, repairIsFreeIssue);

export const UpdateEquipmentSchema = EquipmentFieldsSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(repairIsFree, repairIsFreeIssue);

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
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

export const SearchEquipmentsSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;