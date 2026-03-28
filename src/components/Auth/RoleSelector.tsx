import { Shield, Users, User } from 'lucide-react';

interface RoleSelectorProps {
  onSelectRole: (role: 'admin' | 'mentor' | 'mentee') => void;
}

export default function RoleSelector({ onSelectRole }: RoleSelectorProps) {
  const roles = [
    {
      id: 'admin',
      title: 'Administrator',
      description: 'Manage mentors, mentees, and track all interactions',
      icon: Shield,
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      id: 'mentor',
      title: 'Mentor',
      description: 'Guide mentees and log your interactions',
      icon: Users,
      color: 'from-green-600 to-emerald-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
    },
    {
      id: 'mentee',
      title: 'Mentee',
      description: 'Get guidance from your assigned mentor',
      icon: User,
      color: 'from-purple-600 to-pink-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Mentor-Mentee Portal</h1>
          <p className="text-lg text-gray-600">Select your role to continue</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                onClick={() => onSelectRole(role.id as 'admin' | 'mentor' | 'mentee')}
                className={`relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 ${role.borderColor} ${role.bgColor}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${role.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>

                <div className="relative p-8 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${role.color} text-white mb-4`}>
                    <Icon className="w-8 h-8" />
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{role.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{role.description}</p>

                  <div className="mt-6 flex items-center justify-center space-x-2 text-sm font-semibold text-gray-700 group-hover:text-gray-900">
                    <span>Continue</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12 text-center text-sm text-gray-600">
          <p>Secure authentication • Privacy protected • No personal data shared</p>
        </div>
      </div>
    </div>
  );
}
