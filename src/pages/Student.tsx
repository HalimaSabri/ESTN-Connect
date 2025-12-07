import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Student = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the student schedule page (good design)
    navigate('/student/schedule');
  }, [navigate]);

  return null;
};

export default Student;
