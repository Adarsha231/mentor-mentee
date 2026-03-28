import { useState, useEffect } from 'react';
import { Assignment, Mentor, Mentee, Interaction, supabase } from '../../lib/supabase';
import { FileText, Calendar, User } from 'lucide-react';

interface ReportsSectionProps {
  assignments: Assignment[];
  mentors: Mentor[];
  mentees: Mentee[];
  interactions: Interaction[];
}

export default function ReportsSection({ assignments, mentors, mentees }: ReportsSectionProps) {
  const [reportType, setReportType] = useState<'individual' | 'yearly' | 'mentor'>('individual');
  const [selectedAssignment, setSelectedAssignment] = useState('');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [selectedMentor, setSelectedMentor] = useState('');
  const [reportData, setReportData] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(false);

  const getAssignmentLabel = (assignment: Assignment) => {
    const mentor = mentors.find(m => m.id === assignment.mentor_id);
    const mentee = mentees.find(m => m.id === assignment.mentee_id);
    return `${mentor?.name || 'Unknown'} → ${mentee?.name || 'Unknown'}`;
  };

  const generateReport = async () => {
    setLoading(true);
    let query = supabase.from('interactions').select('*');

    if (reportType === 'individual' && selectedAssignment) {
      query = query.eq('assignment_id', selectedAssignment);
    } else if (reportType === 'yearly' && selectedYear) {
      const startDate = `${selectedYear}-01-01`;
      const endDate = `${selectedYear}-12-31`;
      query = query.gte('interaction_date', startDate).lte('interaction_date', endDate);
    } else if (reportType === 'mentor' && selectedMentor) {
      const mentorAssignments = assignments.filter(a => a.mentor_id === selectedMentor);
      const assignmentIds = mentorAssignments.map(a => a.id);
      if (assignmentIds.length > 0) {
        query = query.in('assignment_id', assignmentIds);
      }
    }

    const { data } = await query.order('interaction_date', { ascending: false });
    setReportData(data || []);
    setLoading(false);
  };

  useEffect(() => {
    if (
      (reportType === 'individual' && selectedAssignment) ||
      (reportType === 'yearly' && selectedYear) ||
      (reportType === 'mentor' && selectedMentor)
    ) {
      generateReport();
    }
  }, [reportType, selectedAssignment, selectedYear, selectedMentor]);

  const getInteractionAssignment = (assignmentId: string) => {
    const assignment = assignments.find(a => a.id === assignmentId);
    if (!assignment) return { mentor: 'Unknown', mentee: 'Unknown' };

    const mentor = mentors.find(m => m.id === assignment.mentor_id);
    const mentee = mentees.find(m => m.id === assignment.mentee_id);

    return {
      mentor: mentor?.name || 'Unknown',
      mentee: mentee?.name || 'Unknown',
    };
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Generate Reports</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => setReportType('individual')}
            className={`p-4 rounded-lg border-2 transition-all ${
              reportType === 'individual'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <FileText className={`w-6 h-6 mx-auto mb-2 ${reportType === 'individual' ? 'text-blue-600' : 'text-gray-400'}`} />
            <p className="text-sm font-semibold text-gray-900">Individual Report</p>
          </button>

          <button
            onClick={() => setReportType('yearly')}
            className={`p-4 rounded-lg border-2 transition-all ${
              reportType === 'yearly'
                ? 'border-green-600 bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Calendar className={`w-6 h-6 mx-auto mb-2 ${reportType === 'yearly' ? 'text-green-600' : 'text-gray-400'}`} />
            <p className="text-sm font-semibold text-gray-900">Yearly Report</p>
          </button>

          <button
            onClick={() => setReportType('mentor')}
            className={`p-4 rounded-lg border-2 transition-all ${
              reportType === 'mentor'
                ? 'border-orange-600 bg-orange-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <User className={`w-6 h-6 mx-auto mb-2 ${reportType === 'mentor' ? 'text-orange-600' : 'text-gray-400'}`} />
            <p className="text-sm font-semibold text-gray-900">Mentor Report</p>
          </button>
        </div>

        <div className="space-y-4">
          {reportType === 'individual' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Assignment</label>
              <select
                value={selectedAssignment}
                onChange={(e) => setSelectedAssignment(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose an assignment...</option>
                {assignments.map((assignment) => (
                  <option key={assignment.id} value={assignment.id}>
                    {getAssignmentLabel(assignment)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {reportType === 'yearly' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              >
                {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          )}

          {reportType === 'mentor' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Mentor</label>
              <select
                value={selectedMentor}
                onChange={(e) => setSelectedMentor(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Choose a mentor...</option>
                {mentors.map((mentor) => (
                  <option key={mentor.id} value={mentor.id}>
                    {mentor.name} - {mentor.specialization}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <p className="text-gray-600">Loading report...</p>
        </div>
      ) : reportData.length > 0 ? (
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900">Report Results</h3>
            <span className="text-sm text-gray-600">{reportData.length} interactions found</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mentor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mentee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notes</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reportData.map((interaction) => {
                  const { mentor, mentee } = getInteractionAssignment(interaction.assignment_id);
                  return (
                    <tr key={interaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(interaction.interaction_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{mentor}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{mentee}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {interaction.interaction_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{interaction.notes || '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <p className="text-gray-600">No interactions found for the selected criteria</p>
        </div>
      )}
    </div>
  );
}
