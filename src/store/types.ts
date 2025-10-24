import { Recipe } from "../utils/types";

export interface recipeState {
    recipes: Recipe[];
    isLoaded: boolean;
    errorMessage: string | null;
}