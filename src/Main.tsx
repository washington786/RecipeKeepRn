/* eslint-disable prettier/prettier */
import { onAuthStateChanged } from 'firebase/auth';
import React, { useEffect } from 'react';
import { auth } from './services/firebaseConfig';
import { store } from './store';
import { setUser } from './store/authSlice';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';

const Main = () => {
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            store.dispatch(setUser(user));
        });
        return unsubscribe;
    }, []);

    return (
        <NavigationContainer>
            <AppNavigator />
        </NavigationContainer>
    );
}

export default Main;
