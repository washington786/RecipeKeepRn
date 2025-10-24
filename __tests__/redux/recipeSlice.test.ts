/* eslint-disable prettier/prettier */

import recipeReducer, { addRecipe, fetchRecipes, removeRecipe } from '../../src/store/recipeSlice';

import { Recipe } from '../../src/utils/types';

// Mock API
jest.mock('../../src/services/recipeApi', () => ({
    fetchRecipes: jest.fn(),
    createRecipe: jest.fn(),
    deleteRecipe: jest.fn(),
}));

describe('recipeSlice', () => {
    const mockRecipe: Recipe = {
        id: '1',
        title: 'Pasta',
        ingredients: ['pasta', 'sauce'],
        instructions: 'Boil pasta, add sauce',
    };

    const initialState = {
        recipes: [],
        isLoaded: false,
        errorMessage: null,
    };

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should handle fetchRecipes.fulfilled', () => {
        const newState = recipeReducer(initialState, {
            type: fetchRecipes.fulfilled.type,
            payload: [mockRecipe],
        });
        expect(newState.recipes).toEqual([mockRecipe]);
        expect(newState.isLoaded).toBe(true);
        expect(newState.errorMessage).toBeNull();
    });

    it('should handle addRecipe.fulfilled', () => {
        const newState = recipeReducer(initialState, {
            type: addRecipe.fulfilled.type,
            payload: mockRecipe,
        });
        expect(newState.recipes).toEqual([mockRecipe]);
    });

    it('should handle removeRecipe.fulfilled', () => {
        const stateWithRecipe = {
            ...initialState,
            recipes: [mockRecipe, { ...mockRecipe, id: '2' }],
        };
        const newState = recipeReducer(stateWithRecipe, {
            type: removeRecipe.fulfilled.type,
            payload: '1',
        });
        expect(newState.recipes).toHaveLength(1);
        expect(newState.recipes[0].id).toBe('2');
    });

    it('should handle fetchRecipes.rejected', () => {
        const error = 'Permission denied';
        const newState = recipeReducer(initialState, {
            type: fetchRecipes.rejected.type,
            payload: error,
        });
        expect(newState.errorMessage).toBe(error);
    });
});
