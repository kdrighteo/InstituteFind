import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'contacts',
  timestamps: true,
  underscored: true,
  modelName: 'Contact'
})
export class Contact extends Model<Contact> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  category!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  city!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  country!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    field: 'phone_number',
  })
  phoneNumber?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    field: 'email_address',
    validate: {
      isEmail: true,
    },
  })
  declare emailAddress: string | null;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare website: string | null;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
    field: 'physical_address',
  })
  declare physicalAddress: string | null;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare notes: string | null;

  // SQLite doesn't support TSVECTOR type, using TEXT instead
  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare searchVector: string | null;

  @Column({
    type: DataType.DATE,
    field: 'created_at',
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  createdAt!: Date;

  @Column({
    type: DataType.DATE,
    field: 'updated_at',
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  updatedAt!: Date;
}
