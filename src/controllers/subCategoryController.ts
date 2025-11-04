import { Request, Response } from 'express';
import { SubCategory, Category } from '../models';
import { validationResult } from 'express-validator';

/**
 * Create a new subcategory
 * POST /api/v1/subcategories
 */
export const createSubCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { name, image, description, taxApplicability, tax, categoryId } = req.body;

    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      res.status(404).json({ 
        success: false, 
        message: 'Parent category not found' 
      });
      return;
    }

    // Use category tax values as default if not provided
    const subCategoryData = {
      name,
      image,
      description,
      taxApplicability: taxApplicability !== undefined ? taxApplicability : category.taxApplicability,
      tax: tax !== undefined ? tax : category.tax,
      category: categoryId
    };

    // Create subcategory
    const subCategory = await SubCategory.create(subCategoryData);

    // Populate category details
    await subCategory.populate('category', 'name');

    res.status(201).json({
      success: true,
      message: 'Sub-category created successfully',
      data: subCategory
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error creating sub-category', 
      error: error.message 
    });
  }
};

/**
 * Get all subcategories
 * GET /api/v1/subcategories
 */
export const getAllSubCategories = async (_: any, res: Response): Promise<void> => {
  try {
    const subCategories = await SubCategory.find()
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching sub-categories', 
      error: error.message 
    });
  }
};

/**
 * Get all subcategories under a category
 * GET /api/v1/categories/:categoryId/subcategories
 */
export const getSubCategoriesByCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { categoryId } = req.params;

    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
      return;
    }

    const subCategories = await SubCategory.find({ category: categoryId })
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching sub-categories', 
      error: error.message 
    });
  }
};

/**
 * Get subcategory by ID or name
 * GET /api/v1/subcategories/:identifier
 */
export const getSubCategoryByIdOrName = async (req: Request, res: Response): Promise<void> => {
  try {
    const { identifier } = req.params;

    // Try to find by ID first, then by name
    let subCategory = null;
    
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      // Valid ObjectId format
      subCategory = await SubCategory.findById(identifier).populate('category', 'name');
    }
    
    if (!subCategory) {
      // Try finding by name (case-insensitive)
      subCategory = await SubCategory.findOne({ 
        name: { $regex: new RegExp(`^${identifier}$`, 'i') } 
      }).populate('category', 'name');
    }

    if (!subCategory) {
      res.status(404).json({ 
        success: false, 
        message: 'Sub-category not found' 
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: subCategory
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching sub-category', 
      error: error.message 
    });
  }
};

/**
 * Update subcategory
 * PUT /api/v1/subcategories/:id
 */
export const updateSubCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    // Check if subcategory exists
    const subCategory = await SubCategory.findById(id);
    if (!subCategory) {
      res.status(404).json({ 
        success: false, 
        message: 'Sub-category not found' 
      });
      return;
    }

    // If category is being updated, verify it exists
    if (updates.categoryId) {
      const category = await Category.findById(updates.categoryId);
      if (!category) {
        res.status(404).json({ 
          success: false, 
          message: 'Category not found' 
        });
        return;
      }
      updates.category = updates.categoryId;
      delete updates.categoryId;
    }

    // Update subcategory
    const updatedSubCategory = await SubCategory.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate('category', 'name');

    res.status(200).json({
      success: true,
      message: 'Sub-category updated successfully',
      data: updatedSubCategory
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating sub-category', 
      error: error.message 
    });
  }
};