import React from 'react';
import { Download } from 'lucide-react';

const PDFViewer = ({ title, fileUrl, fallbackText }) => {
  return (
    <div className="space-y-6 animate-fade-in h-[80vh] flex flex-col">
      <div className="flex items-center justify-between border-b border-dark-border pb-4">
        <h2 className="text-3xl font-bold flex items-center space-x-3">
          <span className="text-accent-blue font-mono">&gt;</span>
          <span>{title}</span>
        </h2>
        <a 
          href={fileUrl} 
          download 
          className="flex items-center space-x-2 px-4 py-2 bg-dark-card hover:bg-dark-border border border-dark-border rounded text-sm transition-colors"
        >
          <Download size={16} />
          <span>Download</span>
        </a>
      </div>

      <div className="flex-grow glass-card overflow-hidden rounded-xl border border-dark-border/50 relative">
        <object 
          data={fileUrl} 
          type="application/pdf" 
          className="w-full h-full absolute inset-0"
        >
          <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4">
            <p className="text-slate-400 font-mono">{fallbackText || "PDF cannot be displayed in this browser."}</p>
            <a href={fileUrl} download className="text-accent-blue hover:underline">
              Download the PDF instead
            </a>
          </div>
        </object>
      </div>
    </div>
  );
};

export default PDFViewer;
