import { useState } from 'react';

export const ApiTest = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testApi = async () => {
    setLoading(true);
    setResult('');

    try {
      // Test health endpoint
      const healthResponse = await fetch('http://localhost:8000/api/health');
      const healthData = await healthResponse.json();
      
      // Test registration
      const registerResponse = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          first_name: 'Test2',
          last_name: 'User2',
          email: 'test2@example.com',
          password: 'password123',
          password_confirmation: 'password123',
          role: 'student',
        }),
      });
      const registerData = await registerResponse.json();

      // Test login
      const loginResponse = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test2@example.com',
          password: 'password123',
        }),
      });
      const loginData = await loginResponse.json();

      setResult(JSON.stringify({
        health: healthData,
        register: registerData,
        login: loginData,
      }, null, 2));
    } catch (error) {
      setResult(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">API Test</h2>
      
      <button
        onClick={testApi}
        disabled={loading}
        className="mb-4 bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 disabled:bg-gray-400"
      >
        {loading ? 'Testing...' : 'Test API Endpoints'}
      </button>

      {result && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2">Results:</h3>
          <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto text-sm">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
};
