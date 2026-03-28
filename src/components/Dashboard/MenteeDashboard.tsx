import { useState, useEffect } from 'react';
import { supabase, Assignment, Interaction, Mentor } from '../../lib/supabase';
import { User, LogOut, MessageSquare, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function MenteeDashboard() {
  const { signOut, profile } = useAuth();
  const [myAssignment, setMyAssignment] = useState<Assignment | null>(null);
  const [myMentor, setMyMentor] = useState<Mentor | null>(null);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenteeData();
  }, [profile]);

  async function fetchMenteeData() {
    if (!profile?.mentee_id) {
      setLoading(false);
      return;
    }

    const { data: assignmentData } = await supabase
      .from('assignments')
      .select('*')
      .eq('mentee_id', profile.mentee_id)
      .eq('status', 'active')
      .maybeSingle();

    if (assignmentData) {
      setMyAssignment(assignmentData);

      const { data: mentorData } = await supabase
        .from('mentors')
        .select('*')
        .eq('id', assignmentData.mentor_id)
        .maybeSingle();

      if (mentorData) setMyMentor(mentorData);

      const { data: interactionsData } = await supabase
        .from('interactions')
        .select('*')
        .eq('assignment_id', assignmentData.id)
        .order('interaction_date', { ascending: false });

      if (interactionsData) setInteractions(interactionsData);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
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
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-2 rounded-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Mentee Portal</h1>
                <p className="text-xs text-gray-500">Your Mentorship Journey</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{profile?.full_name}</p>
                <p className="text-xs text-gray-500">Mentee</p>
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
        {myMentor ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">My Mentor</h2>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-3 rounded-full">
                      <User className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{myMentor.name}</p>
                      <p className="text-sm text-gray-600">{myMentor.email}</p>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-700">Specialization</p>
                    <p className="text-lg text-green-900 font-semibold">{myMentor.specialization}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Interactions</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{interactions.length}</p>
                  </div>
                  <div className="bg-blue-500 p-3 rounded-lg">
                    <MessageSquare className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Interaction History</h2>
              <div className="space-y-3">
                {interactions.length > 0 ? (
                  interactions.map((interaction) => (
                    <div key={interaction.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {interaction.interaction_type}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(interaction.interaction_date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mt-2">{interaction.notes || 'No notes available'}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No interactions recorded yet</p>
                    <p className="text-sm text-gray-400">Your mentor will add interactions as they happen</p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Mentor Assigned</h2>
            <p className="text-gray-600">You haven't been assigned a mentor yet. Please contact the administrator.</p>
          </div>
        )}
      </div>
    </div>
  );
}
