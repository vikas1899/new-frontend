export const checkDeviceCompatibility = () => {
  const ua = navigator.userAgent;
  
  let os = 'Unknown';
  if (ua.indexOf('Win') !== -1) os = 'Windows';
  else if (ua.indexOf('Mac') !== -1) os = 'macOS';
  else if (ua.indexOf('Linux') !== -1) os = 'Linux';
  
  let browser = 'Unknown';
  let version = '0';
  
  if (ua.indexOf('Chrome') !== -1) {
    browser = 'Chrome';
    version = ua.match(/Chrome\/(\d+)/)?.[1] || '0';
  } else if (ua.indexOf('Firefox') !== -1) {
    browser = 'Firefox';
    version = ua.match(/Firefox\/(\d+)/)?.[1] || '0';
  } else if (ua.indexOf('Safari') !== -1) {
    browser = 'Safari';
    version = ua.match(/Version\/(\d+)/)?.[1] || '0';
  }
  
  const versionNum = parseInt(version);
  const supported = (
    (browser === 'Chrome' && versionNum >= 90) ||
    (browser === 'Firefox' && versionNum >= 88) ||
    (browser === 'Safari' && versionNum >= 14)
  );
  
  return {
    os,
    browser,
    browser_version: version,
    success: supported,
  };
};