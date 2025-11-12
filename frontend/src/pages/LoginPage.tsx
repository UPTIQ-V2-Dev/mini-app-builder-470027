import { LoginForm } from '@/components/auth/LoginForm';

export const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome to App
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Your modern application
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
};