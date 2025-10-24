/* eslint-disable prettier/prettier */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Recipe } from './types';

// Keys
const AUTH_KEY = 'recipe_keeper_uid';
const RECIPES_KEY = 'recipe_keeper_recipes';

// Auth Storage
export const saveAuthSession = async (uid: string): Promise<void> => {
    await AsyncStorage.setItem(AUTH_KEY, uid);
};

export const getAuthSession = async (): Promise<string | null> => {
    return await AsyncStorage.getItem(AUTH_KEY);
};

export const clearAuthSession = async (): Promise<void> => {
    await AsyncStorage.removeItem(AUTH_KEY);
};


export const saveRecipesCache = async (recipes: Recipe[]): Promise<void> => {
    await AsyncStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
};

export const getRecipesCache = async (): Promise<Recipe[] | null> => {
    const json = await AsyncStorage.getItem(RECIPES_KEY);
    return json ? JSON.parse(json) : null;
};

export const clearRecipesCache = async (): Promise<void> => {
    await AsyncStorage.removeItem(RECIPES_KEY);
};
