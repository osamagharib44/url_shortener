// analytics.model.ts
import { Column, Model, Table, CreatedAt, Index } from 'sequelize-typescript';

@Table({ tableName: 'analytics' })
export class Analytics extends Model<Analytics> {
  @Column({ primaryKey: true, autoIncrement: true })
  id: number;

  @Index
  @Column({ allowNull: false })
  shortCode: string;

  @Column({ allowNull: false })
  ip: string;

  @Column({ allowNull: true })
  userAgent: string;

  @Column({ allowNull: true })
  referrer: string;

  @CreatedAt
  @Column
  resolvedAt: Date;
}
