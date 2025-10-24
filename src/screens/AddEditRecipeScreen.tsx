/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from 'react';
import { Alert, StyleSheet, ScrollView } from 'react-native';
import { Input, Button, Text } from 'react-native-elements';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addRecipe, updateRecipe } from '../store/recipeSlice';
import { useNavigation, useRoute } from '@react-navigation/native';

const AddEditRecipeScreen = () => {
    const dispatch = useAppDispatch();
    const navigation = useNavigation();
    const route = useRoute();
    const { recipeId } = route.params as { recipeId?: string } || {};
    const { uid } = useAppSelector((state) => state.auth);
    const recipes = useAppSelector((state) => state.recipes.recipes);

    const isEditing = !!recipeId;
    const existingRecipe = isEditing ? recipes.find((r) => r.id === recipeId) : null;

    const [title, setTitle] = useState(existingRecipe?.title || '');
    const [ingredientsInput, setIngredientsInput] = useState(
        existingRecipe?.ingredients.join(', ') || ''
    );
    const [instructions, setInstructions] = useState(existingRecipe?.instructions || '');

    useEffect(() => {
        if (existingRecipe) {
            setTitle(existingRecipe.title);
            setIngredientsInput(existingRecipe.ingredients.join(', '));
            setInstructions(existingRecipe.instructions);
        }
    }, [existingRecipe]);

    const handleSubmit = async () => {
        if (!title.trim() || !ingredientsInput.trim() || !instructions.trim() || !uid) {
            Alert.alert('Validation Error', 'All fields are required.');
            return;
        }

        const ingredients = ingredientsInput
            .split(',')
            .map((i) => i.trim())
            .filter(Boolean);

        if (ingredients.length === 0) {
            Alert.alert('Validation Error', 'At least one ingredient is required.');
            return;
        }

        const recipeData = { title: title.trim(), ingredients, instructions: instructions.trim() };

        try {
            if (isEditing && recipeId) {
                await dispatch(updateRecipe({ uid, recipeId, updates: recipeData })).unwrap();
            } else {
                await dispatch(addRecipe({ uid, recipe: recipeData })).unwrap();
            }
            navigation.goBack();
        } catch (err: any) {
            Alert.alert('Save Failed', typeof err === 'string' ? err : 'Unknown error');
        }
    };

    return (
        <ScrollView style={styles.container} testID={isEditing ? 'edit-recipe-screen' : 'add-recipe-screen'}>
            <Text h4 style={styles.title}>
                {isEditing ? 'Edit Recipe' : 'Add Recipe'}
            </Text>

            <Input
                testID="recipe-title-input"
                placeholder="Recipe Title"
                value={title}
                onChangeText={setTitle}
                containerStyle={styles.input}
            />

            <Input
                testID="recipe-ingredients-input"
                placeholder="Ingredients (comma-separated)"
                value={ingredientsInput}
                onChangeText={setIngredientsInput}
                multiline
                numberOfLines={3}
                containerStyle={styles.input}
            />

            <Input
                testID="recipe-instructions-input"
                placeholder="Instructions"
                value={instructions}
                onChangeText={setInstructions}
                multiline
                numberOfLines={6}
                containerStyle={styles.input}
            />

            <Button
                testID="save-recipe-button"
                title={isEditing ? 'Update Recipe' : 'Save Recipe'}
                onPress={handleSubmit}
                buttonStyle={styles.button}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { textAlign: 'center', marginBottom: 20 },
    input: { marginBottom: 15 },
    button: { backgroundColor: '#2196f3', paddingVertical: 12, borderRadius: 8 },
});

export default AddEditRecipeScreen;
