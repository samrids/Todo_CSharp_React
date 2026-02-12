import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function CompletedTodos() {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to main page - user can use filter there
        navigate('/', { state: { filter: 'Completed' } });
    }, [navigate]);

    return null;
}

export default CompletedTodos;
