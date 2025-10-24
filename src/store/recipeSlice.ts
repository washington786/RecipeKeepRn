/* eslint-disable prettier/prettier */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Recipe } from '../utils/types';
import { AddRecipeToDb as createApi, FetchRecipes as fetchApi, UpdateRecipe as updateApi, deleteRecipe as deleteApi } from '../services/recipeApi';
import { recipeState } from './types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState: recipeState = {
    errorMessage: null,
    isLoaded: false,
    recipes: [],
}

export const fetchRecipes = createAsyncThunk<
    Recipe[],
    string,
    { rejectValue: string }
>('recipes/fetch', async (uid, { rejectWithValue }) => {
    try {
        const recipes = await fetchApi(uid);
        await AsyncStorage.setItem('recipes', JSON.stringify(recipes));
        return recipes;
    } catch (err: any) {
        return rejectWithValue(err.message || 'Failed to load recipes');
    }
});

export const addRecipe = createAsyncThunk<
    Recipe,
    { uid: string; recipe: Omit<Recipe, 'id'> },
    { rejectValue: string }
>('recipes/add', async ({ uid, recipe }, { rejectWithValue }) => {
    try {
        const newRecipe = await createApi(uid, recipe);
        return newRecipe;
    } catch (err: any) {
        return rejectWithValue(err.message || 'Failed to add recipe');
    }
});

export const removeRecipe = createAsyncThunk<
    string, // recipeId
    { uid: string; recipeId: string },
    { rejectValue: string }
>('recipes/remove', async ({ uid, recipeId }, { rejectWithValue }) => {
    try {
        await deleteApi(uid, recipeId);
        return recipeId;
    } catch (err: any) {
        return rejectWithValue(err.message || 'Failed to delete recipe');
    }
});

export const updateRecipe = createAsyncThunk<
    Recipe,
    { uid: string; recipeId: string; updates: Partial<Recipe> },
    { rejectValue: string }
>('recipes/update', async ({ uid, recipeId, updates }, { rejectWithValue }) => {
    try {
        await updateApi(uid, recipeId, updates);
        return { id: recipeId, ...updates } as Recipe;
    } catch (err: any) {
        return rejectWithValue(err.message || 'Failed to update recipe');
    }
});

// slice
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
            })
            .addCase(updateRecipe.fulfilled, (state, action) => {
                const index = state.recipes.findIndex(r => r.id === action.payload.id);
                if (index !== -1) {
                    state.recipes[index] = { ...state.recipes[index], ...action.payload };
                }
            });
    },
});

export const { clearError } = recipeSlice.actions;

export default recipeSlice.reducer;
