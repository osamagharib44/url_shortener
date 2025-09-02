import { Table, Column, Model, DataType, Default } from 'sequelize-typescript';

@Table({
  paranoid: true,
  timestamps: true,
})
export class Url extends Model<Url> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
    primaryKey: true,
  })
  short_code: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  long_url: string;

  @Default(0)
  @Column(DataType.INTEGER)
  hit_count: number;
}
