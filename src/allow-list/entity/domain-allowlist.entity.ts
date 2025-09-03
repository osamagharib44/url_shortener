import { Column, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'domain_allowlist' })
export class DomainAllowlist extends Model<DomainAllowlist> {
  @Column({ primaryKey: true, autoIncrement: true })
  id: number;

  @Column({ allowNull: false, unique: true })
  domain: string;
}
