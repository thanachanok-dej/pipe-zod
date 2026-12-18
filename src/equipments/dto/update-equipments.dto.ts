import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}