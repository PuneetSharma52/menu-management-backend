import { Request, Response } from 'express';
import { Item, Category, SubCategory } from '../models';
import { validationResult } from 'express-validator';

/**
 * Create a new item
 * POST /api/v1/items
 */
export const createItem = async (req: Request,res: Response): Promise<void> => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { 
      name, 
      image, 
      description, 
      taxApplicability, 
      tax, 
      baseAmount, 
      discount, 
      categoryId,
      subCategoryId 
    } = req.body;

    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
      return;
    }

    // If subcategory is provided, verify it exists and belongs to the category
    if (subCategoryId) {
      const subCategory = await SubCategory.findById(subCategoryId);
      if (!subCategory) {
        res.status(404).json({ 
          success: false, 
          message: 'Sub-category not found' 
        });
        return;
      }

      if (subCategory.category.toString() !== categoryId) {
        res.status(400).json({ 
          success: false, 
          message: 'Sub-category does not belong to the specified category' 
        });
        return;
      }
    }

    // Calculate total amount
    const totalAmount = baseAmount - (discount || 0);

    // Create item
    const item = await Item.create({
      name,
      image,
      description,
      taxApplicability,
      tax: taxApplicability ? tax : undefined,
      baseAmount,
      discount: discount || 0,
      totalAmount,
      category: categoryId,
      subCategory: subCategoryId || undefined
    });

    // Populate references
    await item.populate([
      { path: 'category', select: 'name' },
      { path: 'subCategory', select: 'name' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: item
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error creating item', 
      error: error.message 
    });
  }
};

/**
 * Get all items
 * GET /api/v1/items
 */
export const getAllItems = async (_: any, res: Response): Promise<void> => {
  try {
    const items = await Item.find()
      .populate('category', 'name')
      .populate('subCategory', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching items', 
      error: error.message 
    });
  }
};

/**
 * Get all items under a category
 * GET /api/v1/categories/:categoryId/items
 */
export const getItemsByCategory = async (req: Request, res: Response): Promise<void> => {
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

    const items = await Item.find({ category: categoryId })
      .populate('category', 'name')
      .populate('subCategory', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching items', 
      error: error.message 
    });
  }
};

/**
 * Get all items under a subcategory
 * GET /api/v1/subcategories/:subCategoryId/items
 */
export const getItemsBySubCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { subCategoryId } = req.params;

    // Verify subcategory exists
    const subCategory = await SubCategory.findById(subCategoryId);
    if (!subCategory) {
      res.status(404).json({ 
        success: false, 
        message: 'Sub-category not found' 
      });
      return;
    }

    const items = await Item.find({ subCategory: subCategoryId })
      .populate('category', 'name')
      .populate('subCategory', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching items', 
      error: error.message 
    });
  }
};

/**
 * Get item by ID or name
 * GET /api/v1/items/:identifier
 */
export const getItemByIdOrName = async (req: Request, res: Response): Promise<void> => {
  try {
    const { identifier } = req.params;

    // Try to find by ID first, then by name
    let item = null;
    
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      // Valid ObjectId format
      item = await Item.findById(identifier)
        .populate('category', 'name')
        .populate('subCategory', 'name');
    }
    
    if (!item) {
      // Try finding by name (case-insensitive)
      item = await Item.findOne({ 
        name: { $regex: new RegExp(`^${identifier}$`, 'i') } 
      })
        .populate('category', 'name')
        .populate('subCategory', 'name');
    }

    if (!item) {
      res.status(404).json({ 
        success: false, 
        message: 'Item not found' 
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: item
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching item', 
      error: error.message 
    });
  }
};

/**
 * Search items by name
 * GET /api/v1/items/search?name=query
 */
export const searchItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name } = req.query;

    if (!name || typeof name !== 'string') {
      res.status(400).json({ 
        success: false, 
        message: 'Search query parameter "name" is required' 
      });
      return;
    }

    // Search using text index and regex for flexible matching
    const items = await Item.find({
      name: { $regex: name, $options: 'i' }
    })
      .populate('category', 'name')
      .populate('subCategory', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error searching items', 
      error: error.message 
    });
  }
};

/**
 * Update item
 * PUT /api/v1/items/:id
 */
export const updateItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    // Check if item exists
    const item = await Item.findById(id);
    if (!item) {
      res.status(404).json({ 
        success: false, 
        message: 'Item not found' 
      });
      return;
    }

    // Verify category if being updated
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

    // Verify subcategory if being updated
    if (updates.subCategoryId) {
      const subCategory = await SubCategory.findById(updates.subCategoryId);
      if (!subCategory) {
        res.status(404).json({ 
          success: false, 
          message: 'Sub-category not found' 
        });
        return;
      }
      updates.subCategory = updates.subCategoryId;
      delete updates.subCategoryId;
    }

    // Recalculate total if baseAmount or discount is updated
    if (updates.baseAmount !== undefined || updates.discount !== undefined) {
      const baseAmount = updates.baseAmount !== undefined ? updates.baseAmount : item.baseAmount;
      const discount = updates.discount !== undefined ? updates.discount : item.discount;
      updates.totalAmount = baseAmount - discount;
    }

    // Update item
    const updatedItem = await Item.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    )
      .populate('category', 'name')
      .populate('subCategory', 'name');

    res.status(200).json({
      success: true,
      message: 'Item updated successfully',
      data: updatedItem
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating item', 
      error: error.message 
    });
  }
};
