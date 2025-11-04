import express from 'express';
import * as categoryController from '../controllers/categoryController';
import * as subCategoryController from '../controllers/subCategoryController';
import * as itemController from '../controllers/itemController';
import { 
  categoryValidationRules, 
  subCategoryValidationRules, 
  itemValidationRules 
} from '../validators';

const router = express.Router();

/**
 * Category Routes
 */
router.post('/categories', categoryValidationRules, categoryController.createCategory);
router.get('/categories', categoryController.getAllCategories);
router.get('/categories/:identifier', categoryController.getCategoryByIdOrName);
router.put('/categories/:id', categoryValidationRules, categoryController.updateCategory);

/**
 * Sub Category Routes
 */
router.post('/subcategories', subCategoryValidationRules, subCategoryController.createSubCategory);
router.get('/subcategories', subCategoryController.getAllSubCategories);
router.get('/categories/:categoryId/subcategories', subCategoryController.getSubCategoriesByCategory);
router.get('/subcategories/:identifier', subCategoryController.getSubCategoryByIdOrName);
router.put('/subcategories/:id', subCategoryValidationRules, subCategoryController.updateSubCategory);

/**
 * Item Routes
 */
router.post('/items', itemValidationRules, itemController.createItem);
router.get('/items', itemController.getAllItems);
router.get('/items/search', itemController.searchItems); // Must be before :identifier route
router.get('/categories/:categoryId/items', itemController.getItemsByCategory);
router.get('/subcategories/:subCategoryId/items', itemController.getItemsBySubCategory);
router.get('/items/:identifier', itemController.getItemByIdOrName);
router.put('/items/:id', itemValidationRules, itemController.updateItem);

export default router;