import React, { useState } from "react";
import Input from "../shared/Input";
import Button from "../shared/Button";

const ExamForm = ({ onSubmit, initialData = {}, loading = false }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    subject: initialData.subject || "",
    description: initialData.description || "",
    exam_date: initialData.exam_date || "",
    exam_time: initialData.exam_time || "",
    duration_minutes: initialData.duration_minutes || 60,
    launch_window_minutes: initialData.launch_window_minutes || 30,
    additional_requirements: initialData.additional_requirements || "",
  });

  const [file, setFile] = useState(null);
  const [requiredChecks, setRequiredChecks] = useState(
    initialData.required_checks || []
  );
  const [errors, setErrors] = useState({});

  const checkOptions = [
    { value: "internet_speed", label: "Internet Speed Test" },
    { value: "device_compatibility", label: "Device Compatibility" },
    { value: "audio_check", label: "Audio Check" },
    { value: "video_check", label: "Video Check" },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (value) => {
    if (requiredChecks.includes(value)) {
      setRequiredChecks(requiredChecks.filter((c) => c !== value));
    } else {
      setRequiredChecks([...requiredChecks, value]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const submitData = new FormData();
    Object.keys(formData).forEach((key) => {
      submitData.append(key, formData[key]);
    });

    if (file) {
      submitData.append("seb_config_file", file);
    }

    submitData.append("required_checks", JSON.stringify(requiredChecks));

    try {
      await onSubmit(submitData);
    } catch (err) {
      setErrors(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Basic Information</h3>

        <Input
          label="Exam Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title?.[0]}
          required
        />

        <Input
          label="Subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          error={errors.subject?.[0]}
          required
        />

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="input-field"
            rows="3"
          />
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Schedule</h3>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Exam Date"
            type="date"
            name="exam_date"
            value={formData.exam_date}
            onChange={handleChange}
            error={errors.exam_date?.[0]}
            required
          />

          <Input
            label="Exam Time"
            type="time"
            name="exam_time"
            value={formData.exam_time}
            onChange={handleChange}
            error={errors.exam_time?.[0]}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Duration (minutes)"
            type="number"
            name="duration_minutes"
            value={formData.duration_minutes}
            onChange={handleChange}
            error={errors.duration_minutes?.[0]}
            min="1"
            required
          />

          <Input
            label="Launch Window (minutes)"
            type="number"
            name="launch_window_minutes"
            value={formData.launch_window_minutes}
            onChange={handleChange}
            error={errors.launch_window_minutes?.[0]}
            min="1"
            required
          />
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Configuration</h3>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SEB Configuration File
          </label>
          <input
            type="file"
            accept=".seb"
            onChange={(e) => setFile(e.target.files[0])}
            className="input-field"
          />
          {errors.seb_config_file && (
            <p className="mt-1 text-sm text-red-600">
              {errors.seb_config_file[0]}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Required Compatibility Checks
          </label>
          <div className="space-y-2">
            {checkOptions.map((option) => (
              <label key={option.value} className="flex items-center">
                <input
                  type="checkbox"
                  checked={requiredChecks.includes(option.value)}
                  onChange={() => handleCheckboxChange(option.value)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Requirements
          </label>
          <textarea
            name="additional_requirements"
            value={formData.additional_requirements}
            onChange={handleChange}
            className="input-field"
            rows="3"
            placeholder="Any special instructions for students..."
          />
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <Button type="button" variant="secondary">
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Exam"}
        </Button>
      </div>
    </form>
  );
};

export default ExamForm;
