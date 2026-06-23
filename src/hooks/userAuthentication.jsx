import { db, auth } from '../firebase/config';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut,
} from 'firebase/auth';
import { useState, useEffect } from 'react'

export const userAuthentication = () =>{
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(null)
    const [cancelled, setCancelled] = useState(false)

    function checkIfIsCancelled(){
        if(cancelled){
            return
        }
    }

    async function createUser(data){
        checkIfIsCancelled()
        
        setLoading(true)
        setError(null)

        try{
            const { user } = await createUserWithEmailAndPassword(
                auth,
                data.email,
                data.password
            )

            await updateProfile(user, {
                displayName: data.displayName
            })

            setLoading(false)

            return user
        }catch(error){
            console.error(error)

            let systemErrorMessage

            if (error.code === 'auth/weak-password' || error.message?.includes("Password")) {
                systemErrorMessage = "A senha precisa conter pelo menos 6 caracteres"
            } else if (error.code === 'auth/email-already-in-use' || error.message?.includes("email-already")) {
                systemErrorMessage = "E-mail já cadastrado"
            } else {
                systemErrorMessage = "Ocorreu um erro, tente novamente mais tarde"
            }
            
            setLoading(false)
            setError(systemErrorMessage)
        }
    }
    
    const logout = () =>{
        
        checkIfIsCancelled()
        signOut(auth)
    }

    const login = async (data) =>{
        checkIfIsCancelled()
        
        setLoading(true)
        setError(false)

        try{
            await signInWithEmailAndPassword(auth, data.email, data.password)
            setLoading(false)
        }catch(error){
            console.error(error)

            let systemErrorMessage

            if (error.code === 'auth/invalid-login-credentials' || error.message?.includes("invalid-login-credentials") || error.code === 'auth/user-not-found' || error.message?.includes("user-not-found") || error.code === 'auth/wrong-password' || error.message?.includes("wrong-password")) {
                systemErrorMessage = "Este usuário não está cadastrado ou as credenciais estão incorretas"
            } else {
                systemErrorMessage = "Ocorreu um erro, tente novamente mais tarde"
            }
            
            setLoading(false)
            setError(systemErrorMessage) 
        }
    }

    useEffect(() => {
        return () => setCancelled(true)
    }, [])

    return {
        auth,
        createUser,
        error,
        loading,
        logout,
        login
    }
}
