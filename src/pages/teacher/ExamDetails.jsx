import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Edit } from "lucide-react";
import Layout from "../../components/shared/Layout";
import Button from "../../components/shared/Button";
import AttemptsList from "../../components/teacher/AttemptsList";
import api from "../../api/client";

const ExamDetails = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExam();
  }, [examId]);

  const loadExam = async () => {
    try {
      const data = await api.getExam(examId);
      setExam(data);
    } catch (error) {
      console.error("Failed to load exam:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </Layout>
    );
  }

  if (!exam) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-gray-600">Exam not found</p>
        </div>
      </Layout>
    );
  }

  const examLink = `${window.location.origin}/exam/${exam.exam_link}`;

  return (
    <Layout>
      <div className="mb-8">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </div>

      <div className="card mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{exam.title}</h1>
            <p className="text-lg text-gray-600 mt-2">{exam.subject}</p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate(`/exams/${exam.id}/edit`)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>

        {exam.description && (
          <p className="text-gray-700 mb-6">{exam.description}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="flex items-center text-gray-700">
            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
            <span>
              {exam.exam_date} at {exam.exam_time}
            </span>
          </div>
          <div className="flex items-center text-gray-700">
            <Clock className="w-5 h-5 mr-2 text-blue-600" />
            <span>Duration: {exam.duration_minutes} minutes</span>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">
            Student Access Link
          </h3>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={examLink}
              readOnly
              className="input-field flex-1"
            />
            <Button
              variant="secondary"
              onClick={() => navigator.clipboard.writeText(examLink)}
            >
              Copy
            </Button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Student Attempts
        </h2>
        <AttemptsList attempts={exam.attempts} />
      </div>
    </Layout>
  );
};

export default ExamDetails;
