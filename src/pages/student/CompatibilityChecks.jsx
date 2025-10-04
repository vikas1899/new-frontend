import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Download, ArrowLeft, CheckCircle } from "lucide-react";
import CompatibilityCheck from "../../components/student/CompatibilityCheck";
import Button from "../../components/shared/Button";
import { useCompatibility } from "../../hooks/useCompatibility";
import api from "../../api/client";

const CompatibilityChecks = () => {
  const { examLink } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { studentId, exam } = location.state || {};

  const [launching, setLaunching] = useState(false);
  const [launchError, setLaunchError] = useState("");
  const [launched, setLaunched] = useState(false);

  const { checks, runCheck, allPassed } = useCompatibility(examLink, studentId);

  if (!studentId || !exam) {
    navigate(`/exam/${examLink}`);
    return null;
  }

  const handleLaunch = async () => {
    setLaunching(true);
    setLaunchError("");

    try {
      const result = await api.launchExam(examLink, studentId);
      setLaunched(true);

      // Download SEB config file
      window.location.href = api.getSebConfigUrl(examLink, studentId);
    } catch (error) {
      setLaunchError(
        error.non_field_errors?.[0] ||
          "Failed to launch exam. Please try again."
      );
    } finally {
      setLaunching(false);
    }
  };

  const requiredChecks = exam.required_checks || [];
  const allChecksCompleted = requiredChecks.every((checkType) =>
    checks.some((check) => check.check_type === checkType)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {exam.title}
                </h1>
                <p className="text-sm text-gray-600">Student: {studentId}</p>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/exam/${examLink}`)}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Compatibility Checks
          </h2>
          <p className="text-gray-600">
            Complete all required checks before launching the exam
          </p>
        </div>

        <CompatibilityCheck
          requiredChecks={requiredChecks}
          checks={checks}
          onRunCheck={runCheck}
        />

        {launchError && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700">{launchError}</p>
          </div>
        )}

        {launched && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-900 mb-1">
                  Exam Launched Successfully
                </h4>
                <p className="text-sm text-green-800">
                  The SEB configuration file should download automatically. Open
                  it with Safe Exam Browser to start your exam.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 card">
          {allChecksCompleted && allPassed ? (
            <div className="text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                All Checks Passed!
              </h3>
              <p className="text-gray-600 mb-6">
                You're ready to launch the exam
              </p>
              <Button
                onClick={handleLaunch}
                disabled={launching || launched}
                className="w-full"
              >
                {launching ? (
                  "Launching..."
                ) : launched ? (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Download SEB Config
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Launch Exam
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="text-center text-gray-600">
              <p>Complete all compatibility checks to proceed</p>
              <p className="text-sm mt-2">
                {checks.length} of {requiredChecks.length} checks completed
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompatibilityChecks;
