import { useEffect, useState } from 'react';


export function useAuth() {
    const [token, setToken] = useState(null);


    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const t = params.get('token');
        if (t) {
            localStorage.setItem('token', t);
            setToken(t);
            window.history.replaceState({}, document.title, '/');
        } else {
            setToken(localStorage.getItem('token'));
        }
    }, []);


    return token;
}