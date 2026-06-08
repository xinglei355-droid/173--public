import { useState } from 'react';
import { sampleTexts } from '../data/templates';

interface InputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onReset: () => void;
}

export function InputArea({ value, onChange, onReset }: InputAreaProps) {
  const [showSamples, setShowSamples] = useState(false);
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  const handleSampleClick = (content: string) => {
    onChange(content);
    setShowSamples(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <h3 className="font-semibold text-slate-700">输入讲稿</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSamples(!showSamples)}
            className="px-3 py-1.5 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
          >
            示例
          </button>
          <button
            onClick={onReset}
            className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            清空
          </button>
        </div>
      </div>

      {showSamples && (
        <div className="px-4 py-3 bg-blue-50 border-b border-blue-100">
          <p className="text-sm text-blue-700 mb-2 font-medium">选择示例讲稿：</p>
          <div className="flex flex-wrap gap-2">
            {sampleTexts.map((sample) => (
              <button
                key={sample.id}
                onClick={() => handleSampleClick(sample.content)}
                className="px-3 py-1.5 text-sm bg-white border border-blue-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-700"
              >
                {sample.title}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="在此输入您的课程讲稿内容..."
          className="w-full h-64 p-3 border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-700 leading-relaxed scrollbar-thin"
        />
        
        <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
          <div className="flex items-center gap-4">
            <span>{charCount} 字符</span>
            <span>{wordCount} 词</span>
          </div>
          {charCount > 0 && (
            <span className="text-primary-600">
              已准备好改写
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
