/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import { View, Alert, StyleSheet } from 'react-native';
import { Input, Button, Text } from 'react-native-elements';
import UseNav from '../hooks/UseNav';

type AuthMode = 'login' | 'signup' | 'reset';

interface AuthFormProps {
    mode: AuthMode;
    onLogin: (email: string, password: string) => Promise<void>;
    onSignup: (email: string, password: string) => Promise<void>;
    onReset: (email: string) => Promise<void>;
}

const AuthForm = ({ mode, onLogin, onSignup, onReset }: AuthFormProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { onResetPassword, onSignIn, onSignUp } = UseNav();


    const handleSubmit = async () => {
        try {
            if (mode === 'login') {
                await onLogin(email, password);
            } else if (mode === 'signup') {
                await onSignup(email, password);
            } else if (mode === 'reset') {
                await onReset(email);
                Alert.alert('Success', 'Password reset email sent.');
            }
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Operation failed');
        }
    };

    const getTitle = () => {
        if (mode === 'login') { return 'Sign In'; }
        if (mode === 'signup') { return 'Create Account'; }
        return 'Reset Password';
    };

    const getButtonText = () => {
        if (mode === 'login') { return 'Login'; }
        if (mode === 'signup') { return 'Sign Up'; }
        return 'Send Reset Email';
    };

    return (
        <View testID="auth-form" style={styles.container}>
            <Text h4 style={styles.title}>
                {getTitle()}
            </Text>

            <Input
                testID="email-input"
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                containerStyle={styles.input}
            />

            {mode !== 'reset' && (
                <Input
                    testID="password-input"
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    containerStyle={styles.input}
                />
            )}

            <Button
                testID="submit-button"
                title={getButtonText()}
                onPress={handleSubmit}
                buttonStyle={styles.button}
            />

            {mode === 'login' && (
                <>
                    <Button
                        testID="forgot-password-button"
                        type="clear"
                        title="Forgot Password?"
                        onPress={onResetPassword}
                        titleStyle={styles.link}
                    />
                    <Button
                        testID="signup-button"
                        type="clear"
                        title="Don’t have an account? Sign up"
                        onPress={onSignUp}
                        titleStyle={styles.link}
                    />
                </>
            )}

            {mode !== 'login' && (
                <Button
                    testID="back-to-login-button"
                    type="clear"
                    title="← Back to Login"
                    onPress={onSignIn}
                    titleStyle={styles.link}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 20,
    },
    title: {
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        marginBottom: 15,
    },
    button: {
        backgroundColor: '#2196f3',
        borderRadius: 8,
        paddingVertical: 12,
    },
    link: {
        color: '#2196f3',
        fontSize: 14,
    },
});

export default AuthForm;
