import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ChefDeFiliere = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the chef de filiere students page (good design)
    navigate('/chef-de-filiere/students');
  }, [navigate]);

  return null;
};

export default ChefDeFiliere;
