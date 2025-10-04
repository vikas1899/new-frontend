import { useState, useEffect } from 'react';
import api from '../api/client';

export const useCompatibility = (examLink, studentId) => {
  const [checks, setChecks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchChecks = async () => {
    if (!examLink || !studentId) return;
    
    try {
      setLoading(true);
      const data = await api.getCompatibilityChecks(examLink, studentId);
      setChecks(data);
    } catch (error) {
      console.error('Failed to fetch checks:', error);
    } finally {
      setLoading(false);
    }
  };

  const runCheck = async (checkType, resultData) => {
    const check = await api.submitCompatibilityCheck({
      exam_link: examLink,
      student_identifier: studentId,
      check_type: checkType,
      result_data: resultData,
    });
    
    setChecks(prev => {
      const filtered = prev.filter(c => c.check_type !== checkType);
      return [...filtered, check];
    });
    
    return check;
  };

  const allPassed = checks.every(check => check.status === 'passed');

  useEffect(() => {
    fetchChecks();
  }, [examLink, studentId]);

  return { checks, loading, runCheck, fetchChecks, allPassed };
};