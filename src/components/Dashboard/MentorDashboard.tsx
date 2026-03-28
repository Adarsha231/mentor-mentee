import { useState, useEffect } from 'react';
import { supabase, Assignment, Interaction, Mentee } from '../../lib/supabase';
import { Users, LogOut, MessageSquare, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function MentorDashboard() {
  const { signOut, profile } = useAuth();
  const [myAssignments, setMyAssignments] = useState<Assignment[]>([]);
  const [myMentees, setMyMentees] = useState<Mentee[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMentorData();
  }, [profile]);

  async function fetchMentorData() {
    if (!profile?.mentor_id) {
      setLoading(false);
      return;
    }

    const { data: assignmentsData } = await supabase
      .from('assignments')
      .select('*')
      .eq('mentor_id', profile.mentor_id)
      .eq('status', 'active');

    if (assignmentsData) {
      setMyAssignments(assignmentsData);

      const menteeIds = assignmentsData.map(a => a.mentee_id);
      const { data: menteesData } = await supabase
        .from('mentees')
        .select('*')
        .in('id', menteeIds);

      if (menteesData) setMyMentees(menteesData);

      const assignmentIds = assignmentsData.map(a => a.id);
      if (assignmentIds.length > 0) {
        const { data: interactionsData } = await supabase
          .from('interactions')
          .select('*')
          .in('assignment_id', assignmentIds)
          .order('interaction_date', { ascending: false })
          .limit(10);

        if (interactionsData) setInteractions(interactionsData);
      }
    }

    setLoading(false);
  }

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
                <h1 className="text-xl font-bold text-gray-900">Mentor Portal</h1>
                <p className="text-xs text-gray-500">Your Mentees</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{profile?.full_name}</p>
                <p className="text-xs text-gray-500">Mentor</p>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Mentees</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{myMentees.length}</p>
              </div>
              <div className="bg-blue-500 p-3 rounded-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Interactions</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{interactions.length}</p>
              </div>
              <div className="bg-green-500 p-3 rounded-lg">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">My Mentees</h2>
            <div className="space-y-3">
              {myMentees.length > 0 ? (
                myMentees.map((mentee) => (
                  <div key={mentee.id} className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">{mentee.name}</p>
                    <p className="text-sm text-gray-600">{mentee.email}</p>
                    <p className="text-sm text-gray-500 mt-1">Interests: {mentee.interests}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No mentees assigned yet</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Interactions</h2>
            <div className="space-y-3">
              {interactions.length > 0 ? (
                interactions.map((interaction) => (
                  <div key={interaction.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {interaction.interaction_type}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(interaction.interaction_date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{interaction.notes || 'No notes'}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No interactions recorded yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
