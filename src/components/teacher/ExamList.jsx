import React from "react";
import ExamCard from "./ExamCard";

const ExamList = ({ exams, loading, onDelete }) => {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading exams...</p>
      </div>
    );
  }

  if (exams.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No exams found. Create your first exam!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {exams.map((exam) => (
        <ExamCard key={exam.id} exam={exam} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default ExamList;
