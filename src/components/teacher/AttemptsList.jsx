import React from "react";
import StatusBadge from "../shared/StatusBadge";

const AttemptsList = ({ attempts }) => {
  if (!attempts || attempts.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-600">No attempts yet</p>
      </div>
    );
  }

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="card overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Student
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Started At
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Completed At
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Checks Passed
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {attempts.map((attempt) => (
            <tr key={attempt.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {attempt.student_identifier}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={attempt.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDateTime(attempt.started_at)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {attempt.completed_at
                  ? formatDateTime(attempt.completed_at)
                  : "-"}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {attempt.all_checks_passed ? (
                  <span className="text-green-600">✓ Yes</span>
                ) : (
                  <span className="text-red-600">✗ No</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttemptsList;
