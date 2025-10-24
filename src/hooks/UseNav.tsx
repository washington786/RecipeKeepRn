/* eslint-disable prettier/prettier */

import { NavigationProp, useNavigation } from '@react-navigation/native';
import { NavigationScreenTypes } from '../utils/types';


const UseNav = () => {
  const navigation = useNavigation<NavigationProp<NavigationScreenTypes>>();
  function onSignIn() {
    navigation.navigate('Auth', { mode: 'login' });
  }
  function onSignUp() {
    navigation.navigate('Auth', { mode: 'signup' });
  }
  function onResetPassword() {
    navigation.navigate('Auth', { mode: 'reset' });
  }

  function onGoBack() {
    navigation.goBack();
  }

  function onIngredientDetails(ingredientId: string) {
    navigation.navigate('RecipeDetails', { recipeId: ingredientId });
  }

  function onEditIngredient(id: string) {
    navigation.navigate('EditRecipe', { recipeId: id });
  }

  function onAddIngredient() {
    navigation.navigate('AddRecipe');
  }

  return { onSignIn, onSignUp, onResetPassword, onIngredientDetails, onGoBack, onEditIngredient, onAddIngredient };

};

export default UseNav;
