import React, { useState } from "react";
import { Wifi, Monitor, Mic, Video } from "lucide-react";
import CheckCard from "./CheckCard";
import { checkDeviceCompatibility } from "../../utils/deviceCheck";
import { runSpeedTest } from "../../utils/speedTest";

const CompatibilityCheck = ({ requiredChecks, checks, onRunCheck }) => {
  const [loading, setLoading] = useState({});

  const handleRunCheck = async (checkType) => {
    setLoading({ ...loading, [checkType]: true });

    try {
      let resultData;

      switch (checkType) {
        case "internet_speed":
          resultData = await runSpeedTest();
          break;

        case "device_compatibility":
          resultData = checkDeviceCompatibility();
          break;

        case "audio_check":
          resultData = await checkAudioDevice();
          break;

        case "video_check":
          resultData = await checkVideoDevice();
          break;

        default:
          resultData = { success: false };
      }

      await onRunCheck(checkType, resultData);
    } catch (error) {
      console.error("Check failed:", error);
    } finally {
      setLoading({ ...loading, [checkType]: false });
    }
  };

  const checkAudioDevice = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      return { device_available: true, success: true };
    } catch (error) {
      return { device_available: false, success: false, error: error.message };
    }
  };

  const checkVideoDevice = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach((track) => track.stop());
      return { device_available: true, success: true };
    } catch (error) {
      return { device_available: false, success: false, error: error.message };
    }
  };

  const getCheckStatus = (checkType) => {
    const check = checks.find((c) => c.check_type === checkType);
    return check?.status || "pending";
  };

  const checkConfigs = {
    internet_speed: {
      title: "Internet Speed Test",
      description: "Test your download and upload speed",
      icon: Wifi,
    },
    device_compatibility: {
      title: "Device Compatibility",
      description: "Check browser and operating system",
      icon: Monitor,
    },
    audio_check: {
      title: "Audio Check",
      description: "Test microphone availability",
      icon: Mic,
    },
    video_check: {
      title: "Video Check",
      description: "Test camera availability",
      icon: Video,
    },
  };

  return (
    <div className="space-y-4">
      {requiredChecks.map((checkType) => {
        const config = checkConfigs[checkType];
        if (!config) return null;

        return (
          <CheckCard
            key={checkType}
            title={config.title}
            description={config.description}
            icon={config.icon}
            status={getCheckStatus(checkType)}
            onRun={() => handleRunCheck(checkType)}
            loading={loading[checkType]}
          />
        );
      })}
    </div>
  );
};

export default CompatibilityCheck;
