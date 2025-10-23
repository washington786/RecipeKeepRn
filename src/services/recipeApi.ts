/* eslint-disable prettier/prettier */
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';
import { Recipe } from '../utils/types';

export const getRecipeCollection = (uuid: string) => collection(db, `users/${uuid}/recipes`);

export const FetchRecipes = async (uuid: string): Promise<Recipe[]> => {
    const query = getRecipeCollection(uuid);
    const snapshot = await getDocs(query);
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<Recipe, 'id'>),
    }));
}


export const AddRecipeToDb = async (uuid: string, recipe: Omit<Recipe, 'id'>): Promise<Recipe> => {
    const docRef = await addDoc(getRecipeCollection(uuid), { ...recipe, createdAt: new Date() });
    return { id: docRef.id, ...recipe };
}

export const UpdateRecipe = async (uuid: string, recipeId: string, updateItem: Partial<Recipe>): Promise<void> => {
    const recipeRef = doc(db, `users/${uuid}/recipes`, recipeId);
    await updateDoc(recipeRef, updateItem);
}

export const deleteRecipe = async (uuid: string, recipeId: string): Promise<void> => {
    const docRef = doc(db, `users/${uuid}/recipes`, recipeId);
    await deleteDoc(docRef);
}