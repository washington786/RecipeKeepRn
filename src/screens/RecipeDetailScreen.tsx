/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Button, CheckBox } from 'react-native-elements';
import { useAppSelector } from '../store/hooks';
import { useNavigation, useRoute } from '@react-navigation/native';
import UseNav from '../hooks/UseNav';

const RecipeDetailScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { recipeId } = route.params as { recipeId: string };
    const recipes = useAppSelector((state) => state.recipes.recipes);
    const recipe = recipes.find((r) => r.id === recipeId);

    const { onEditIngredient } = UseNav();

    const [checked, setChecked] = useState<Record<number, boolean>>({});

    if (!recipe) {
        return (
            <View style={styles.container}>
                <Text>Recipe not found</Text>
                <Button title="Back" onPress={() => navigation.goBack()} />
            </View>
        );
    }

    const toggleCheck = (index: number) => {
        setChecked((prev) => ({ ...prev, [index]: !prev[index] }));
    };

    const resetChecklist = () => {
        setChecked({});
    };

    return (
        <ScrollView testID="recipe-detail-screen" style={styles.container}>
            <Text h3 style={styles.title}>
                {recipe.title}
            </Text>

            <Text style={styles.sectionTitle}>
                Ingredients (Checklist)
            </Text>
            {recipe.ingredients.map((ing, i) => (
                <CheckBox
                    key={i}
                    title={ing}
                    checked={!!checked[i]}
                    onPress={() => toggleCheck(i)}
                    containerStyle={styles.checkbox}
                    testID={`ingredient-checkbox-${i}`}
                />
            ))}

            <Button
                testID="reset-checklist-button"
                title="Reset Checklist"
                onPress={resetChecklist}
                buttonStyle={styles.resetButton}
            />

            <Text style={styles.sectionTitle}>
                Instructions
            </Text>
            <Text style={styles.instructions}>{recipe.instructions}</Text>

            <Button
                testID="edit-recipe-button"
                title="Edit Recipe"
                onPress={() => onEditIngredient(recipeId)}
                buttonStyle={styles.editButton}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { marginBottom: 20, textAlign: 'center' },
    sectionTitle: { marginTop: 20, marginBottom: 10 },
    checkbox: { backgroundColor: '#fff', borderWidth: 0, marginLeft: 0, padding: 5 },
    instructions: { fontSize: 16, lineHeight: 24 },
    resetButton: { backgroundColor: '#ff9800', marginTop: 15, borderRadius: 8 },
    editButton: { backgroundColor: '#2196f3', marginTop: 15, borderRadius: 8 },
});

export default RecipeDetailScreen;
