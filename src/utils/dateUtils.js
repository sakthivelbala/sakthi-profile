export const calculateYearsOfExperience = (startDateStr) => {
  const start = new Date(startDateStr);
  const now = new Date();
  
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  
  if (months < 0 || (months === 0 && now.getDate() < start.getDate())) {
    years--;
    months += 12;
  }
  
  // Return something like "7.4" or "7+" depending on preference.
  // We'll return a decimal fixed to 1 for high precision, e.g., "7.3"
  const totalYears = years + (months / 12);
  return totalYears.toFixed(1);
};
