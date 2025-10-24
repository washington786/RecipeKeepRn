/* eslint-disable prettier/prettier */
import React, { useEffect } from 'react';
import { View, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { useSelector } from 'react-redux';
import { useRoute } from '@react-navigation/native';
import { RootState } from '../store';
import { login, register, forgotPassword, clearError } from '../store/authSlice';
import AuthForm from '../components/AuthForm';
import { AuthMode } from '../utils/types';
import { useAppDispatch } from '../store/hooks';


const AuthScreen = () => {
    const dispatch = useAppDispatch();
    const route = useRoute();

    const { mode = 'login' } = (route.params as { mode?: AuthMode }) || {};

    const { error, isLoading } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (error) {
            Alert.alert('Auth Error', error);
            dispatch(clearError());
        }
    }, [error, dispatch]);

    const handleLogin = async (email: string, password: string) => {
        await dispatch(login({ email, password })).unwrap();
    };

    const handleSignup = async (email: string, password: string) => {
        await dispatch(register({ email, password })).unwrap();
    };

    const handleReset = async (email: string) => {
        await dispatch(forgotPassword(email)).unwrap();
    };

    return (
        <View testID="auth-screen" style={styles.container}>
            <AuthForm
                mode={mode}
                onLogin={handleLogin}
                onSignup={handleSignup}
                onReset={handleReset}
            />
            {isLoading &&
                <ActivityIndicator size="large" color="#0000ff" animating={isLoading} />
            }
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
});

export default AuthScreen;
