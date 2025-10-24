/* eslint-disable prettier/prettier */
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    signIn,
    signUp,
    resetPassword,
    signOut,
} from '../services/api';
import { User } from 'firebase/auth';
import { AuthState } from './types';


const initialState: AuthState = {
    user: null,
    uid: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

// Thunks
export const login = createAsyncThunk<
    User,
    { email: string; password: string },
    { rejectValue: string }
>('auth/login', async ({ email, password }, { rejectWithValue }) => {
    try {
        const user = await signIn(email, password);
        await AsyncStorage.setItem('uid', user.uid);
        return user;
    } catch (err: any) {
        return rejectWithValue(err.message || 'Login failed');
    }
});

export const register = createAsyncThunk<
    User,
    { email: string; password: string },
    { rejectValue: string }
>('auth/register', async ({ email, password }, { rejectWithValue }) => {
    try {
        const user = await signUp(email, password);
        await AsyncStorage.setItem('uid', user.uid);
        return user;
    } catch (err: any) {
        return rejectWithValue(err.message || 'Registration failed');
    }
});

export const forgotPassword = createAsyncThunk<
    void,
    string,
    { rejectValue: string }
>('auth/forgotPassword', async (email, { rejectWithValue }) => {
    try {
        await resetPassword(email);
    } catch (err: any) {
        return rejectWithValue(err.message || 'Reset email failed');
    }
});

export const logout = createAsyncThunk<void, void>('auth/logout', async () => {
    await signOut();
    await AsyncStorage.removeItem('uid');
});

// Restore session on app start
export const restoreSession = createAsyncThunk<User | null, void>(
    'auth/restoreSession',
    async (_, { rejectWithValue }) => {
        try {
            const uid = await AsyncStorage.getItem('uid');
            if (!uid) { return null; }
            return null;
        } catch (err) {
            return rejectWithValue('Session restore failed');
        }
    },
);

// Slice
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearError: state => {
            state.error = null;
        },
        setUser: (state, action: PayloadAction<User | null>) => {
            state.user = action.payload;
            state.uid = action.payload?.uid || null;
            state.isAuthenticated = !!action.payload;
            state.isLoading = false;
            state.error = null;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(login.pending, state => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.user = action.payload;
                state.uid = action.payload.uid;
                state.isAuthenticated = true;
                state.isLoading = false;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || 'Login failed';
            })
            .addCase(register.fulfilled, (state, action) => {
                state.user = action.payload;
                state.uid = action.payload.uid;
                state.isAuthenticated = true;
                state.isLoading = false;
            })
            .addCase(logout.fulfilled, state => {
                state.user = null;
                state.uid = null;
                state.isAuthenticated = false;
            })
            .addCase(forgotPassword.rejected, (state, action) => {
                state.error = action.payload || 'Reset failed';
            });
    },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;
