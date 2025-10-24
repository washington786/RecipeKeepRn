/* eslint-disable prettier/prettier */
export interface Recipe {
    id?: string;
    title: string;
    ingredients: string[];
    instructions: string;
    createdAt?: string;
}

export type NavigationScreenTypes = {
    Home: undefined;
    RecipeDetails: { recipeId: string };
    AddEditRecipe: { recipeId?: string } | undefined;
    AddRecipe: undefined;
    EditRecipe: { recipeId: string };
    Auth: { mode: 'login' | 'signup' | 'reset' };
}

export type AuthMode = 'login' | 'signup' | 'reset';
