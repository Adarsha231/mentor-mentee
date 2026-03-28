import { useState, useEffect } from 'react';
import { supabase, Mentor, Mentee, Assignment, Interaction } from '../../lib/supabase';
import { Users, UserCheck, Link2, MessageSquare, LogOut, Plus, UserPlus, Search } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import MentorForm from './MentorForm';
import MenteeForm from './MenteeForm';
import AssignmentForm from './AssignmentForm';
import InteractionForm from './InteractionForm';
import AssignmentList from './AssignmentList';
import ReportsSection from './ReportsSection';

export default function AdminDashboard() {
  const { signOut, profile } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [mentees, setMentees] = useState<Mentee[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    await Promise.all([
      fetchMentors(),
      fetchMentees(),
      fetchAssignments(),
      fetchInteractions(),
    ]);
    setLoading(false);
  }

  async function fetchMentors() {
    const { data } = await supabase.from('mentors').select('*').order('created_at', { ascending: false });
    if (data) setMentors(data);
  }

  async function fetchMentees() {
    const { data } = await supabase.from('mentees').select('*').order('created_at', { ascending: false });
    if (data) setMentees(data);
  }

  async function fetchAssignments() {
    const { data } = await supabase.from('assignments').select('*').order('assigned_date', { ascending: false });
    if (data) setAssignments(data);
  }

  async function fetchInteractions() {
    const { data } = await supabase.from('interactions').select('*').order('interaction_date', { ascending: false });
    if (data) setInteractions(data);
  }

  const stats = [
    { label: 'Total Mentors', value: mentors.length, icon: Users, color: 'bg-blue-500' },
    { label: 'Total Mentees', value: mentees.length, icon: UserCheck, color: 'bg-green-500' },
    { label: 'Active Assignments', value: assignments.filter(a => a.status === 'active').length, icon: Link2, color: 'bg-cyan-500' },
    { label: 'Total Interactions', value: interactions.length, icon: MessageSquare, color: 'bg-orange-500' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-2 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Portal</h1>
                <p className="text-xs text-gray-500">Mentor-Mentee Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{profile?.full_name}</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
              <button
                onClick={() => signOut()}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-1 mb-8 bg-white p-1 rounded-lg shadow-sm">
          {['dashboard', 'mentors', 'mentees', 'assignments', 'interactions', 'reports'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  onClick={() => setActiveTab('mentors')}
                  className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <UserPlus className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-900">Add Mentor</span>
                </button>
                <button
                  onClick={() => setActiveTab('mentees')}
                  className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <UserPlus className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-900">Add Mentee</span>
                </button>
                <button
                  onClick={() => setActiveTab('assignments')}
                  className="flex items-center space-x-3 p-4 bg-cyan-50 rounded-lg hover:bg-cyan-100 transition-colors"
                >
                  <Link2 className="w-5 h-5 text-cyan-600" />
                  <span className="font-medium text-cyan-900">Create Assignment</span>
                </button>
                <button
                  onClick={() => setActiveTab('reports')}
                  className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                >
                  <Search className="w-5 h-5 text-orange-600" />
                  <span className="font-medium text-orange-900">View Reports</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'mentors' && (
          <div className="space-y-6">
            <MentorForm onSuccess={fetchMentors} />
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">All Mentors</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Specialization</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mentors.map((mentor) => (
                      <tr key={mentor.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{mentor.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mentor.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mentor.specialization}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'mentees' && (
          <div className="space-y-6">
            <MenteeForm onSuccess={fetchMentees} />
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">All Mentees</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interests</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mentees.map((mentee) => (
                      <tr key={mentee.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{mentee.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mentee.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mentee.interests}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-6">
            <AssignmentForm mentors={mentors} mentees={mentees} onSuccess={fetchAssignments} />
            <AssignmentList assignments={assignments} mentors={mentors} mentees={mentees} onUpdate={fetchAssignments} />
          </div>
        )}

        {activeTab === 'interactions' && (
          <div>
            <InteractionForm assignments={assignments} mentors={mentors} mentees={mentees} onSuccess={fetchInteractions} />
          </div>
        )}

        {activeTab === 'reports' && (
          <ReportsSection assignments={assignments} mentors={mentors} mentees={mentees} interactions={interactions} />
        )}
      </div>
    </div>
  );
}
