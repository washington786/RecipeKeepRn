/* eslint-disable prettier/prettier */
import { signInWithEmailAndPassword, User, signOut as FirebaseSignOut, createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithPopup } from 'firebase/auth';
import { auth } from './firebaseConfig';

export const signUp = async (email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
};

export const signIn = async (email: string, password: string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
};

export const signInWithGoogle = async () => {
    // const userCredential = await signInWithPopup(auth, auth.);
    // return userCredential.user;
    console.log('Sign In With Google');

};

export const signOut = async () => {
    await FirebaseSignOut(auth);
}

export const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
};

