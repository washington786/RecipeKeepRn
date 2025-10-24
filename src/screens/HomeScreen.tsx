/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, RefreshControl, Alert } from 'react-native';
import { Button, Text } from 'react-native-elements';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchRecipes, removeRecipe } from '../store/recipeSlice';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import UseNav from '../hooks/UseNav';

const HomeScreen = () => {
    const dispatch = useAppDispatch();
    const { onAddIngredient, onIngredientDetails } = UseNav();

    const { uid } = useAppSelector((state) => state.auth);
    const { recipes, isLoaded, errorMessage } = useAppSelector((state) => state.recipes);

    const [search, setSearch] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        if (uid) {
            dispatch(fetchRecipes(uid));
        }
    }, [dispatch, uid]);

    useEffect(() => {
        if (errorMessage) {
            Alert.alert('Error', errorMessage);
        }
    }, [errorMessage]);

    const onRefresh = async () => {
        setRefreshing(true);
        if (uid) { await dispatch(fetchRecipes(uid)); }
        setRefreshing(false);
    };

    const handleDelete = (recipeId: string) => {
        Alert.alert(
            'Delete Recipe',
            'Are you sure?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => uid && dispatch(removeRecipe({ uid, recipeId })) },
            ]
        );
    };

    const filteredRecipes = recipes.filter((r) =>
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.ingredients.some((ing) => ing.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <View testID="home-screen" style={styles.container}>
            <SearchBar value={search} onChangeText={setSearch} />

            {filteredRecipes.length === 0 && isLoaded ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No recipes found.</Text>
                    <Text style={styles.emptySubtext}>Tap "+" to add your first recipe!</Text>
                </View>
            ) : (
                <FlatList
                    data={filteredRecipes}
                    keyExtractor={(item) => item.id!}
                    renderItem={({ item }) => (
                        <RecipeCard
                            recipe={item}
                            onPress={() => onIngredientDetails(item.id!)}
                            onSwipeToDelete={() => handleDelete(item.id!)}
                        />
                    )}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                    contentContainerStyle={filteredRecipes.length === 0 ? styles.listEmpty : null}
                />
            )}

            <Button
                testID="add-recipe-button"
                icon={{ name: 'add', color: 'white' }}
                onPress={onAddIngredient}
                buttonStyle={styles.fab}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyText: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
    listEmpty: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default HomeScreen;
