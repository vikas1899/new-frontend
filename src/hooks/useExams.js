import { useState, useEffect } from 'react';
import api from '../api/client';

export const useExams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExams = async () => {
    try {
      setLoading(true);
      const data = await api.getExams();
      setExams(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch exams');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  const createExam = async (formData) => {
    const newExam = await api.createExam(formData);
    setExams([...exams, newExam]);
    return newExam;
  };

  const deleteExam = async (examId) => {
    await api.deleteExam(examId);
    setExams(exams.filter(exam => exam.id !== examId));
  };

  return { exams, loading, error, createExam, deleteExam, refreshExams: fetchExams };
};