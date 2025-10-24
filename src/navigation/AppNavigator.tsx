/* eslint-disable prettier/prettier */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

import { NavigationScreenTypes } from '../utils/types';

import { AuthScreen, AddEditRecipeScreen, HomeScreen, RecipeDetailScreen } from '../screens';

const Stack = createStackNavigator<NavigationScreenTypes>();

const AppNavigator = () => {
    const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

    return (
        <Stack.Navigator
            initialRouteName={isAuthenticated ? 'Home' : 'Auth'}
            screenOptions={{
                headerShown: false,
            }}
        >
            {isAuthenticated ? (
                <>
                    <Stack.Screen name="Home" component={HomeScreen} />
                    <Stack.Screen name="AddEditRecipe" component={AddEditRecipeScreen} />
                    <Stack.Screen name="RecipeDetails" component={RecipeDetailScreen} />
                </>
            ) : (
                <Stack.Screen
                    name="Auth"
                    component={AuthScreen}
                    options={{ animationTypeForReplace: isAuthenticated ? 'push' : 'pop' }}
                />
            )}
        </Stack.Navigator>
    );
};

export default AppNavigator;
