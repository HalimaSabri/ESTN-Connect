import { useState } from 'react';
import { authApi, LoginCredentials } from '../api/auth';

interface LoginResult {
  success: boolean;
  user?: any;
  token?: string;
  message?: string;
  error?: string;
}

export const RoleTest = () => {
  const [selectedRole, setSelectedRole] = useState('student');
  const [result, setResult] = useState<LoginResult | null>(null);
  const [loading, setLoading] = useState(false);

  const testAccounts = {
    student: { email: 'test@example.com', password: 'password123', name: 'Student Test' },
    professor: { email: 'professor@example.com', password: 'password123', name: 'Prof Test' },
    director: { email: 'director@example.com', password: 'password123', name: 'Director Test' },
    chef_filiere: { email: 'chef@example.com', password: 'password123', name: 'Chef Filiere' },
  };

  const handleLogin = async () => {
    setLoading(true);
    setResult(null);
    
    const account = testAccounts[selectedRole as keyof typeof testAccounts];
    
    try {
      const response = await authApi.login({
        email: account.email,
        password: account.password,
      });
      
      setResult({
        success: true,
        user: response.user,
        token: response.token,
        message: `Successfully logged in as ${response.user.role}!`,
      });
    } catch (error) {
      setResult({
        success: false,
        error: error instanceof Error ? error.message : 'Login failed',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Test Different User Roles</h2>
      
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select Role:</label>
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="student">Student</option>
          <option value="professor">Professor</option>
          <option value="director">Director</option>
          <option value="chef_filiere">Chef de Filière</option>
        </select>
      </div>

      <div className="mb-6 p-4 bg-gray-50 rounded-md">
        <h3 className="font-semibold mb-2">Test Account Details:</h3>
        <p><strong>Email:</strong> {testAccounts[selectedRole as keyof typeof testAccounts].email}</p>
        <p><strong>Password:</strong> {testAccounts[selectedRole as keyof typeof testAccounts].password}</p>
        <p><strong>Name:</strong> {testAccounts[selectedRole as keyof typeof testAccounts].name}</p>
      </div>

      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400"
      >
        {loading ? 'Logging in...' : `Login as ${selectedRole}`}
      </button>

      {result && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Result:</h3>
          {result.success ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-800 font-medium">{result.message}</p>
              <div className="mt-2 text-sm">
                <p><strong>User ID:</strong> {result.user?.id}</p>
                <p><strong>Name:</strong> {result.user?.first_name} {result.user?.last_name}</p>
                <p><strong>Email:</strong> {result.user?.email}</p>
                <p><strong>Role:</strong> {result.user?.role}</p>
                <p><strong>Token:</strong> {result.token?.substring(0, 20)}...</p>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-800 font-medium">Login Failed</p>
              <p className="text-red-600 text-sm">{result.error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
