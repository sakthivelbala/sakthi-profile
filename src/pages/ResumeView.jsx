import React from 'react';
import PDFViewer from '../components/common/PDFViewer';

const ResumeView = () => {
  return (
    <PDFViewer 
      title="Resume" 
      fileUrl="/assets/resume.pdf" 
      fallbackText="Please place your resume.pdf in the public/assets folder."
    />
  );
};

export default ResumeView;
