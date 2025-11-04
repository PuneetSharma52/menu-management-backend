import { Request, Response } from 'express';
import { Category } from '../models';
import { validationResult } from 'express-validator';

/**
 * Create a new category
 * POST /api/v1/categories
 */
export const createCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { name, image, description, taxApplicability, tax, taxType } = req.body;

    // Check if category already exists
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      res.status(409).json({ 
        success: false, 
        message: 'Category with this name already exists' 
      });
      return;
    }

    // Create category
    const category = await Category.create({
      name,
      image,
      description,
      taxApplicability,
      tax: taxApplicability ? tax : undefined,
      taxType: taxApplicability ? taxType : undefined
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error creating category', 
      error: error.message 
    });
  }
};

/**
 * Get all categories
 * GET /api/v1/categories
 */
export const getAllCategories = async (_: any, res: Response): Promise<void> => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching categories', 
      error: error.message 
    });
  }
};

/**
 * Get category by ID or name
 * GET /api/v1/categories/:identifier
 */
export const getCategoryByIdOrName = async (req: Request, res: Response): Promise<void> => {
  try {
    const { identifier } = req.params;

    // Try to find by ID first, then by name
    let category = null;
    
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      // Valid ObjectId format
      category = await Category.findById(identifier);
    }
    
    if (!category) {
      // Try finding by name (case-insensitive)
      category = await Category.findOne({ 
        name: { $regex: new RegExp(`^${identifier}$`, 'i') } 
      });
    }

    if (!category) {
      res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: category
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching category', 
      error: error.message 
    });
  }
};

/**
 * Update category
 * PUT /api/v1/categories/:id
 */
export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Validate request
    // const errors = validationResult(req);
    // if (!errors.isEmpty()) {
    //   res.status(400).json({ success: false, errors: errors.array() });
    //   return;
    // }

    // Check if category exists
    const category = await Category.findById(id);
    if (!category) {
      res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
      return;
    }

    // Update category
    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: updatedCategory
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating category', 
      error: error.message 
    });
  }
};