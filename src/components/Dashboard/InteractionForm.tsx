import { useState } from 'react';
import { supabase, Assignment, Mentor, Mentee } from '../../lib/supabase';
import { MessageSquare } from 'lucide-react';

interface InteractionFormProps {
  assignments: Assignment[];
  mentors: Mentor[];
  mentees: Mentee[];
  onSuccess: () => void;
}

export default function InteractionForm({ assignments, mentors, mentees, onSuccess }: InteractionFormProps) {
  const [assignmentId, setAssignmentId] = useState('');
  const [interactionDate, setInteractionDate] = useState('');
  const [interactionType, setInteractionType] = useState<'meeting' | 'call' | 'email' | 'workshop'>('meeting');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: insertError } = await supabase
      .from('interactions')
      .insert({
        assignment_id: assignmentId,
        interaction_date: interactionDate,
        interaction_type: interactionType,
        notes,
      });

    if (insertError) {
      setError(insertError.message);
    } else {
      setAssignmentId('');
      setInteractionDate('');
      setInteractionType('meeting');
      setNotes('');
      onSuccess();
    }

    setLoading(false);
  };

  const getAssignmentLabel = (assignment: Assignment) => {
    const mentor = mentors.find(m => m.id === assignment.mentor_id);
    const mentee = mentees.find(m => m.id === assignment.mentee_id);
    return `${mentor?.name || 'Unknown'} → ${mentee?.name || 'Unknown'}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center space-x-2 mb-4">
        <MessageSquare className="w-5 h-5 text-orange-600" />
        <h2 className="text-xl font-bold text-gray-900">Add Interaction</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assignment</label>
            <select
              value={assignmentId}
              onChange={(e) => setAssignmentId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            >
              <option value="">Select assignment...</option>
              {assignments.map((assignment) => (
                <option key={assignment.id} value={assignment.id}>
                  {getAssignmentLabel(assignment)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              value={interactionDate}
              onChange={(e) => setInteractionDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              value={interactionType}
              onChange={(e) => setInteractionType(e.target.value as 'meeting' | 'call' | 'email' | 'workshop')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="meeting">Meeting</option>
              <option value="call">Call</option>
              <option value="email">Email</option>
              <option value="workshop">Workshop</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              rows={3}
              placeholder="Add interaction details..."
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 disabled:opacity-50 transition-all"
        >
          {loading ? 'Adding...' : 'Add Interaction'}
        </button>
      </form>
    </div>
  );
}
