/* eslint-disable prettier/prettier */
export interface Recipe {
    id?: string;
    title: string;
    ingredients: string[];
    instructions: string;
    createdAt?: string;
}

export interface NavigationScreenTypes {
    Home: undefined;
    RecipeDetails: { recipeId: string };
    AddRecipe: undefined;
    EditRecipe: { recipeId: string };
    Auth: { mode: 'login' | 'signup' | 'reset' };
}

export type AuthMode = 'login' | 'signup' | 'reset';
