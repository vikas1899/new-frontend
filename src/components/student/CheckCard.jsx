import React from "react";
import { CheckCircle, XCircle, Loader } from "lucide-react";
import Button from "../shared/Button";

const CheckCard = ({
  title,
  description,
  icon: Icon,
  status,
  onRun,
  loading,
}) => {
  const getStatusIcon = () => {
    if (loading)
      return <Loader className="w-6 h-6 text-blue-600 animate-spin" />;
    if (status === "passed")
      return <CheckCircle className="w-6 h-6 text-green-600" />;
    if (status === "failed")
      return <XCircle className="w-6 h-6 text-red-600" />;
    return null;
  };

  const getStatusColor = () => {
    if (status === "passed") return "border-green-300 bg-green-50";
    if (status === "failed") return "border-red-300 bg-red-50";
    return "border-gray-300 bg-white";
  };

  return (
    <div
      className={`border-2 rounded-lg p-6 ${getStatusColor()} transition-colors`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <Icon className="w-8 h-8 text-blue-600 mr-3" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
        {getStatusIcon()}
      </div>

      <Button
        onClick={onRun}
        disabled={loading || status === "passed"}
        size="sm"
        variant={status === "passed" ? "secondary" : "primary"}
      >
        {loading ? "Running..." : status === "passed" ? "Passed" : "Run Check"}
      </Button>
    </div>
  );
};

export default CheckCard;
