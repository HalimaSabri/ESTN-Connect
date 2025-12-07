import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Director = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the directeur statistics page (good design)
    navigate('/directeur/statistics');
  }, [navigate]);

  return null;
};

export default Director;
