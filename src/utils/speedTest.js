export const runSpeedTest = async () => {
  try {
    // Simple download speed test using a small file
    const startTime = Date.now();
    const response = await fetch('https://httpbin.org/bytes/1000000'); // 1MB test
    const endTime = Date.now();
    
    const durationSeconds = (endTime - startTime) / 1000;
    const downloadSpeed = (1 / durationSeconds).toFixed(2); // Approximate Mbps
    
    // Simulate upload test (in real app, you'd upload to your server)
    const uploadSpeed = (downloadSpeed * 0.4).toFixed(2); // Rough estimate
    const ping = Math.floor(Math.random() * 50) + 10; // Simulated
    
    const success = downloadSpeed >= 5 && uploadSpeed >= 1 && ping < 100;
    
    return {
      download_speed: parseFloat(downloadSpeed),
      upload_speed: parseFloat(uploadSpeed),
      ping,
      success,
    };
  } catch (error) {
    return {
      download_speed: 0,
      upload_speed: 0,
      ping: 999,
      success: false,
      error: error.message,
    };
  }
};