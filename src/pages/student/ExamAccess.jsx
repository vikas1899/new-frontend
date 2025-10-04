import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import ExamInfo from "../../components/student/ExamInfo";
import Input from "../../components/shared/Input";
import Button from "../../components/shared/Button";
import api from "../../api/client";

const ExamAccess = () => {
  const { examLink } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [studentId, setStudentId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadExam();
  }, [examLink]);

  const loadExam = async () => {
    try {
      const data = await api.getExamByLink(examLink);
      setExam(data);
    } catch (error) {
      setError("Exam not found or not available");
    } finally {
      setLoading(false);
    }
  };

  const handleStart = () => {
    if (!studentId.trim()) {
      setError("Please enter your email or student ID");
      return;
    }
    navigate(`/exam/${examLink}/compatibility`, { state: { studentId, exam } });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading exam...</p>
        </div>
      </div>
    );
  }

  if (error || !exam) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="card max-w-md text-center">
          <p className="text-red-600">{error || "Exam not found"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">
              SEB Exam Platform
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <ExamInfo exam={exam} />

        <div className="card mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Student Identification
          </h3>
          <Input
            label="Email or Student ID"
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="student@example.com"
            error={error}
          />
          <Button onClick={handleStart} className="w-full">
            Start Compatibility Checks
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExamAccess;
