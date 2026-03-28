import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './components/Auth/LoginPage';
import RegisterPage from './components/Auth/RegisterPage';
import RoleSelector from './components/Auth/RoleSelector';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import MentorDashboard from './components/Dashboard/MentorDashboard';
import MenteeDashboard from './components/Dashboard/MenteeDashboard';

function AppContent() {
  const { user, profile, loading } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'mentor' | 'mentee' | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-6 text-lg text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    if (!selectedRole) {
      return <RoleSelector onSelectRole={setSelectedRole} />;
    }

    return isLoginMode ? (
      <LoginPage onToggleMode={() => setIsLoginMode(false)} role={selectedRole} onChangeRole={() => setSelectedRole(null)} />
    ) : (
      <RegisterPage onToggleMode={() => setIsLoginMode(true)} role={selectedRole} onChangeRole={() => setSelectedRole(null)} />
    );
  }

  if (profile.role === 'admin') {
    return <AdminDashboard />;
  }

  if (profile.role === 'mentor') {
    return <MentorDashboard />;
  }

  return <MenteeDashboard />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
