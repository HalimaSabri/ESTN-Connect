import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Teacher = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the professeur dashboard page (good design)
    navigate('/professeur/dashboard');
  }, [navigate]);

  return null;
};

export default Teacher;
