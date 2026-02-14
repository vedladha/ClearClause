import { useCallback, useRef, useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAnalysis } from '@/context/AnalysisContext';
import { useNavigate } from 'react-router-dom';

const UploadZone = () => {
  const { setFile } = useAnalysis();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    const ext = file.name.toLowerCase();
    if (!ext.endsWith('.pdf') && !ext.endsWith('.docx')) {
      alert('Please upload a PDF or DOCX file.');
      return;
    }
    setSelectedFile(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    },
    [handleFile]
  );

  const handleAnalyze = () => {
    if (!selectedFile) return;
    setFile(selectedFile);
    navigate('/processing');
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        className={`relative rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition-colors ${
          dragging ? 'border-primary bg-accent' : 'border-border bg-card hover:border-primary/50'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".pdf,.docx"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        <Upload className="w-10 h-10 mx-auto mb-4 text-muted-foreground" />
        <p className="text-lg font-semibold text-foreground mb-1">Drag & drop your contract here</p>
        <p className="text-sm text-muted-foreground">or click to browse · PDF, DOCX supported</p>
      </div>

      {selectedFile && (
        <div className="mt-4 flex items-center justify-between bg-accent rounded-xl px-4 py-3 animate-fade-in-up">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-accent-foreground" />
            <span className="text-sm font-medium text-foreground truncate max-w-[260px]">{selectedFile.name}</span>
            <span className="text-xs text-muted-foreground">({(selectedFile.size / 1024).toFixed(0)} KB)</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedFile(null);
            }}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="mt-6 flex justify-center">
        <Button variant="hero" size="lg" className="rounded-full px-10 text-base" disabled={!selectedFile} onClick={handleAnalyze}>
          Analyze Contract
        </Button>
      </div>
    </div>
  );
};

export default UploadZone;
