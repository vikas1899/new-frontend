import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Layout from "../../components/shared/Layout";
import ExamForm from "../../components/teacher/ExamForm";
import Button from "../../components/shared/Button";
import { useExams } from "../../hooks/useExams";

const CreateExam = () => {
  const navigate = useNavigate();
  const { createExam } = useExams();
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await createExam(formData);
      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to create exam:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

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
        <h1 className="text-3xl font-bold text-gray-900 mt-4">
          Create New Exam
        </h1>
      </div>

      <ExamForm onSubmit={handleSubmit} loading={loading} />
    </Layout>
  );
};

export default CreateExam;
