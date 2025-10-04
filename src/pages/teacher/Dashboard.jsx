import React from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import Layout from "../../components/shared/Layout";
import ExamList from "../../components/teacher/ExamList";
import Button from "../../components/shared/Button";
import { useExams } from "../../hooks/useExams";

const Dashboard = () => {
  const navigate = useNavigate();
  const { exams, loading, deleteExam } = useExams();

  return (
    <Layout>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Exams</h1>
            <p className="text-gray-600 mt-2">
              Manage your exams and track student attempts
            </p>
          </div>
          <Button onClick={() => navigate("/exams/create")}>
            <Plus className="w-5 h-5 mr-2" />
            Create Exam
          </Button>
        </div>
      </div>

      <ExamList exams={exams} loading={loading} onDelete={deleteExam} />
    </Layout>
  );
};

export default Dashboard;
