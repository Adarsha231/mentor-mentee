import { Assignment, Mentor, Mentee, supabase } from '../../lib/supabase';
import { Trash2 } from 'lucide-react';

interface AssignmentListProps {
  assignments: Assignment[];
  mentors: Mentor[];
  mentees: Mentee[];
  onUpdate: () => void;
}

export default function AssignmentList({ assignments, mentors, mentees, onUpdate }: AssignmentListProps) {
  const getMentorName = (mentorId: string) => {
    return mentors.find(m => m.id === mentorId)?.name || 'Unknown';
  };

  const getMenteeName = (menteeId: string) => {
    return mentees.find(m => m.id === menteeId)?.name || 'Unknown';
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this assignment?')) {
      await supabase.from('assignments').delete().eq('id', id);
      onUpdate();
    }
  };

  const handleStatusChange = async (id: string, newStatus: 'active' | 'inactive' | 'completed') => {
    await supabase.from('assignments').update({ status: newStatus }).eq('id', id);
    onUpdate();
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">All Assignments</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mentor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mentee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {assignments.map((assignment) => (
              <tr key={assignment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {getMentorName(assignment.mentor_id)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {getMenteeName(assignment.mentee_id)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={assignment.status}
                    onChange={(e) => handleStatusChange(assignment.id, e.target.value as 'active' | 'inactive' | 'completed')}
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      assignment.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : assignment.status === 'completed'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(assignment.assigned_date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button
                    onClick={() => handleDelete(assignment.id)}
                    className="text-red-600 hover:text-red-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
