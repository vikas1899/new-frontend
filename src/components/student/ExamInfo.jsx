import React from "react";
import { Calendar, Clock, AlertCircle } from "lucide-react";

const ExamInfo = ({ exam }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{exam.title}</h2>
      <p className="text-lg text-gray-600 mb-6">{exam.subject}</p>

      {exam.description && (
        <p className="text-gray-700 mb-6">{exam.description}</p>
      )}

      <div className="space-y-4 mb-6">
        <div className="flex items-center text-gray-700">
          <Calendar className="w-5 h-5 mr-3 text-blue-600" />
          <span>
            {formatDate(exam.exam_date)} at {exam.exam_time}
          </span>
        </div>

        <div className="flex items-center text-gray-700">
          <Clock className="w-5 h-5 mr-3 text-blue-600" />
          <span>Duration: {exam.duration_minutes} minutes</span>
        </div>
      </div>

      {exam.additional_requirements && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">
                Additional Requirements
              </h4>
              <p className="text-sm text-blue-800">
                {exam.additional_requirements}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamInfo;
