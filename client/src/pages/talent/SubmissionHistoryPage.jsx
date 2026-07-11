import { useEffect, useState } from 'react';
import TalentSidebar from '../../components/talent/TalentSidebar';
import { fetchSubmissionHistory } from '../../api/submissions';

const badgeStyles = {
  Approved:
    'bg-green-500/10 text-green-400 border border-green-500/30',
  Rejected:
    'bg-red-500/10 text-red-400 border border-red-500/30',
  Pending:
    'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30',
};

const SubmissionHistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const { data } = await fetchSubmissionHistory();
      setHistory(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#050505]">
      <TalentSidebar />

      <main className="ml-[220px] flex-1 px-8 py-8">
        <div className="mb-8">
          <h1
            className="text-[28px] font-bold text-white"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Submission History
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Review all your previous submissions and their approval status.
          </p>
        </div>

        {loading ? (
          <div className="text-gray-400 text-sm">
            Loading submission history...
          </div>
        ) : history.length === 0 ? (
          <div className="bg-[#111] border border-gray-800 rounded-xl p-8 text-center">
            <p className="text-gray-400">
              You haven't submitted any tasks yet.
            </p>
          </div>
        ) : (
          <div className="relative pl-8">
            {/* Timeline Line */}
            <div className="absolute left-[17px] top-0 bottom-0 w-[2px] bg-gray-800"></div>

            {history.map((submission) => {
              const status = submission.reviewStatus || 'Pending';

              return (
                <div
                  key={submission._id}
                  className="relative mb-8 last:mb-0"
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute -left-[31px] top-6 w-4 h-4 rounded-full border-4 border-[#050505]
                    ${
                      status === 'Approved'
                        ? 'bg-green-400'
                        : status === 'Rejected'
                        ? 'bg-red-400'
                        : 'bg-yellow-400'
                    }`}
                  ></div>

                  {/* Card */}
                  <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 transition-all hover:border-blue-500/30 hover:shadow-lg">

                    {/* Header */}
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h2 className="text-lg font-semibold text-white">
                          {submission.taskId?.title || 'Untitled Task'}
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                          {new Date(
                            submission.createdAt
                          ).toLocaleString()}
                        </p>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          badgeStyles[status]
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* Notes */}
                    <div className="mt-5">
                      <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                        Notes
                      </p>

                      <div className="bg-[#0D0D0D] border border-gray-800 rounded-lg p-4 text-gray-300 text-sm leading-relaxed">
                        {submission.notes || 'No notes provided.'}
                      </div>
                    </div>

                    {/* File */}
                    {submission.fileUrl && (
                      <div className="mt-5">
                        <a
                          href={submission.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 hover:underline transition-colors"
                        >
                          📎 View Submitted File
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default SubmissionHistoryPage;