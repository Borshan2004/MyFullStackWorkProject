import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { auth } from '../FireBase/Firebase';
import { AuthContext } from './AuthContext';

const AuthProvider = ({ children }) => {

    const [userA, setUserA] = useState(null);


    const provider = new GoogleAuthProvider();

    const EmailPasswordRegistar = (email, password) => {

        return createUserWithEmailAndPassword(auth, email, password)

    }

    const EmailPasswordLogin = (email, password) => {

        return signInWithEmailAndPassword(auth, email, password)

    }

    const LoginwithGoogle = () => {
        return signInWithPopup(auth, provider);
    }

    const Emailpasslogout = () => {

        return signOut(auth);

    }


    useEffect(() => {

        const unscubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUserA(currentUser);
        })

        return () => {
            unscubscribe();
        }

    }, [])



    const userinfo = {
        userA,
        setUserA,
        EmailPasswordRegistar,
        EmailPasswordLogin,
        LoginwithGoogle,
        Emailpasslogout

    }




    return (

        <AuthContext.Provider value={userinfo}>
            {children}
        </AuthContext.Provider>

    );
};

export default AuthProvider;
