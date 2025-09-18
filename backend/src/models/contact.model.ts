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
  emailAddress?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  website?: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
    field: 'physical_address',
  })
  physicalAddress?: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  notes?: string;

  // SQLite doesn't support TSVECTOR type, using TEXT instead
  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  searchVector?: string;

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
