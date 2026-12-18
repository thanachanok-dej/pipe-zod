import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export class CreateEquipmentDto {
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}