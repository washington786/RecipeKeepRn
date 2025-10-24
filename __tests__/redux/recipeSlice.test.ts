/* eslint-disable prettier/prettier */
import recipeReducer, { addRecipe, clearError } from '../../src/store/recipeSlice';
import { Recipe } from '../../src/utils/types';

jest.mock('../../src/services/api', () => ({
    createRecipe: jest.fn(),
}));

describe('recipeSlice', () => {
    const mockRecipe: Recipe = {
        id: '1',
        title: 'Toast',
        ingredients: ['bread', 'butter'],
        instructions: 'Toast bread, add butter',
    };

    const initialState = {
        recipes: [],
        isLoaded: false,
        errorMessage: null,
    };

    it('should handle addRecipe.fulfilled', () => {
        const newState = recipeReducer(
            initialState,
            {
                type: addRecipe.fulfilled.type,
                payload: mockRecipe,
            }
        );
        expect(newState.recipes).toEqual([mockRecipe]);
        expect(newState.errorMessage).toBeNull();
    });

    it('should handle addRecipe.rejected', () => {
        const error = 'Permission denied';
        const newState = recipeReducer(
            initialState,
            {
                type: addRecipe.rejected.type,
                payload: error,
            }
        );
        expect(newState.errorMessage).toBe(error);
    });

    it('should clear error', () => {
        const stateWithError = {
            ...initialState,
            errorMessage: 'Something went wrong',
        };
        const newState = recipeReducer(stateWithError, clearError());
        expect(newState.errorMessage).toBeNull();
    });
});
