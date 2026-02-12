import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function IncompleteTodos() {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to main page - user can use filter there
        navigate('/', { state: { filter: 'Active' } });
    }, [navigate]);

    return null;
}

export default IncompleteTodos;
