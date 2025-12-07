import { LoginTest } from '../components/LoginTest';
import { ApiTest } from '../components/ApiTest';

export default function TestApi() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">API Testing Page</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <LoginTest />
          <ApiTest />
        </div>
      </div>
    </div>
  );
}
