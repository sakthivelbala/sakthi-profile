import React from 'react';
import PDFViewer from '../components/common/PDFViewer';

const CoverLetterView = () => {
  return (
    <PDFViewer 
      title="Cover Letter" 
      fileUrl="/assets/coverletter.pdf" 
      fallbackText="Please place your coverletter.pdf in the public/assets folder."
    />
  );
};

export default CoverLetterView;
