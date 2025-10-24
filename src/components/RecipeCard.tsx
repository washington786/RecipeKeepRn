/* eslint-disable prettier/prettier */
import React from 'react';
import { StyleSheet } from 'react-native';
import { ListItem, Icon } from 'react-native-elements';
import { Recipe } from '../utils/types';

interface RecipeCardProps {
    recipe: Recipe;
    onPress: () => void;
    onSwipeToDelete: () => void;
}

const RecipeCard = ({ recipe, onPress, onSwipeToDelete }: RecipeCardProps) => {
    return (
        <ListItem
            testID={`recipe-card-${recipe.id}`}
            bottomDivider
            onPress={onPress}
            containerStyle={styles.card}
        >
            <ListItem.Content>
                <ListItem.Title style={styles.title}>{recipe.title}</ListItem.Title>
                <ListItem.Subtitle numberOfLines={2}>
                    {recipe.ingredients.join(', ')}
                </ListItem.Subtitle>
            </ListItem.Content>
            <Icon
                name="delete"
                color="red"
                onPress={onSwipeToDelete}
                testID={`delete-recipe-${recipe.id}`}
            />
        </ListItem>
    );
};

const styles = StyleSheet.create({
    card: {
        paddingHorizontal: 10,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default RecipeCard;
