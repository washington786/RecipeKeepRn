/* eslint-disable prettier/prettier */
import { Recipe } from '../utils/types';
import { User } from 'firebase/auth';

export interface recipeState {
    recipes: Recipe[];
    isLoaded: boolean;
    errorMessage: string | null;
}

export interface AuthState {
    user: User | null;
    uid: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}
