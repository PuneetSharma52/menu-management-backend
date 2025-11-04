import mongoose, { Schema, Document } from 'mongoose';

/**
 * Tax Type Enum
 */
export enum TaxType {
  PERCENTAGE = 'percentage',
  FIXED = 'fixed'
}

/**
 * Category Interface
 */
export interface ICategory extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  taxType?: TaxType;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Sub Category Interface
 */
export interface ISubCategory extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  category: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Item Interface
 */
export interface IItem extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  baseAmount: number;
  discount: number;
  totalAmount: number;
  category: mongoose.Types.ObjectId;
  subCategory?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Category Schema
 */
const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true,
      unique: true,
      index: true
    },
    image: {
      type: String,
      required: [true, 'Category image is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Category description is required'],
      trim: true
    },
    taxApplicability: {
      type: Boolean,
      required: [true, 'Tax applicability is required'],
      default: false
    },
    tax: {
      type: Number,
      min: [0, 'Tax cannot be negative'],
      validate: {
        validator: function(this: ICategory, value: number) {
          // Tax is required only if taxApplicability is true
          return !this.taxApplicability || (value !== undefined && value !== null);
        },
        message: 'Tax is required when tax applicability is true'
      }
    },
    taxType: {
      type: String,
      enum: Object.values(TaxType),
      validate: {
        validator: function(this: ICategory, value: string) {
          // TaxType is required only if taxApplicability is true
          return !this.taxApplicability || (value !== undefined && value !== null);
        },
        message: 'Tax type is required when tax applicability is true'
      }
    }
  },
  { timestamps: true }
);

/**
 * Sub Category Schema
 */
const subCategorySchema = new Schema<ISubCategory>(
  {
    name: {
      type: String,
      required: [true, 'Sub category name is required'],
      trim: true,
      index: true
    },
    image: {
      type: String,
      required: [true, 'Sub category image is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Sub category description is required'],
      trim: true
    },
    taxApplicability: {
      type: Boolean,
      default: false
    },
    tax: {
      type: Number,
      min: [0, 'Tax cannot be negative']
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category reference is required'],
      index: true
    }
  },
  { timestamps: true }
);

/**
 * Item Schema
 */
const itemSchema = new Schema<IItem>(
  {
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      index: true
    },
    image: {
      type: String,
      required: [true, 'Item image is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Item description is required'],
      trim: true
    },
    taxApplicability: {
      type: Boolean,
      required: [true, 'Tax applicability is required'],
      default: false
    },
    tax: {
      type: Number,
      min: [0, 'Tax cannot be negative'],
      validate: {
        validator: function(this: IItem, value: number) {
          return !this.taxApplicability || (value !== undefined && value !== null);
        },
        message: 'Tax is required when tax applicability is true'
      }
    },
    baseAmount: {
      type: Number,
      required: [true, 'Base amount is required'],
      min: [0, 'Base amount cannot be negative']
    },
    discount: {
      type: Number,
      default: 0,
      min: [0, 'Discount cannot be negative']
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required'],
      min: [0, 'Total amount cannot be negative']
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category reference is required'],
      index: true
    },
    subCategory: {
      type: Schema.Types.ObjectId,
      ref: 'SubCategory',
      index: true
    }
  },
  { timestamps: true }
);

// Pre-save hook to calculate total amount
itemSchema.pre('save', function(next) {
  this.totalAmount = this.baseAmount - this.discount;
  next();
});

// Create text index for item search
itemSchema.index({ name: 'text', description: 'text' });

/**
 * Export Models
 */
export const Category = mongoose.model<ICategory>('Category', categorySchema);
export const SubCategory = mongoose.model<ISubCategory>('SubCategory', subCategorySchema);
export const Item = mongoose.model<IItem>('Item', itemSchema);