import React from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Edit, Trash2, Clock, Calendar } from "lucide-react";
import Button from "../shared/Button";
import StatusBadge from "../shared/StatusBadge";

const ExamCard = ({ exam, onDelete }) => {
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{exam.title}</h3>
          <p className="text-sm text-gray-500">{exam.subject}</p>
        </div>
        <StatusBadge status={exam.is_active ? "passed" : "pending"} />
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {exam.description || "No description"}
      </p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          {formatDate(exam.exam_date)} at {exam.exam_time}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          {exam.duration_minutes} minutes
        </div>
      </div>

      <div className="text-sm text-gray-500 mb-4">
        {exam.attempts_count || 0} attempt(s)
      </div>

      <div className="flex space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(`/exams/${exam.id}`)}
        >
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate(`/exams/${exam.id}/edit`)}
        >
          <Edit className="w-4 h-4 mr-1" />
          Edit
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => {
            if (window.confirm("Are you sure you want to delete this exam?")) {
              onDelete(exam.id);
            }
          }}
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Delete
        </Button>
      </div>
    </div>
  );
};

export default ExamCard;
