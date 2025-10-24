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

  return { onSignIn, onSignUp, onResetPassword };
}

export default UseNav;
