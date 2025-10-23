/* eslint-disable prettier/prettier */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Recipe } from '../utils/types';
import { AddRecipeToDb } from '../services/recipeApi';

interface recipeState {
    recipes: Recipe[];
    isLoaded: boolean;
    errorMessage: string | null;
}

const initialState: recipeState = {
    errorMessage: null,
    isLoaded: false,
    recipes: [],
}

export const addRecipe = createAsyncThunk<
    Recipe,
    { uuid: string; recipe: Omit<Recipe, 'id'> },
    { rejectValue: string }
>('recipes/AddRecipe', async ({ uuid, recipe }, { rejectWithValue }) => {
    try {
        const newRecipe: Recipe = await AddRecipeToDb(uuid, recipe);
        return newRecipe;
    } catch (error: any) {
        return rejectWithValue(`Failed to add recipe ${error.message}`);
    }
})

const recipeSlice = createSlice({
    name: 'recipes',
    initialState,
    reducers: {
        clearError: (state) => {
            state.errorMessage = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(addRecipe.fulfilled, (state, action) => {
                state.recipes.push(action.payload);
                state.errorMessage = null;
            })
            .addCase(addRecipe.rejected, (state, action) => {
                state.errorMessage = action.payload || 'Unknown error';
            });
    },
});

export const { clearError } = recipeSlice.actions;

export default recipeSlice.reducer;