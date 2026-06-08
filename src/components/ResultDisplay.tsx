import { useState } from 'react';
import type { RewriteResult } from '../types';
import { ScoringPanel } from './ScoringPanel';

interface ResultDisplayProps {
  originalContent: string;
  result: RewriteResult | null;
  isLoading: boolean;
  templateName: string;
}

export function ResultDisplay({ originalContent, result, isLoading, templateName }: ResultDisplayProps) {
  const [copied, setCopied] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  const handleCopy = async () => {
    if (result?.content) {
      await navigator.clipboard.writeText(result.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (result?.content) {
      const blob = new Blob([result.content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `改写讲稿_${new Date().toLocaleDateString()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const renderDiff = () => {
    if (!result) return null;
    const originalLines = originalContent.split('\n');
    const rewrittenLines = result.content.split('\n');
    const maxLines = Math.max(originalLines.length, rewrittenLines.length);

    return (
      <div className="space-y-2">
        {Array.from({ length: maxLines }).map((_, i) => {
          const orig = originalLines[i] || '';
          const rewrit = rewrittenLines[i] || '';
          const isChanged = orig !== rewrit;

          return (
            <div key={i} className="grid grid-cols-2 gap-2 text-sm">
              <div className={`p-2 rounded ${isChanged ? 'bg-red-50 text-red-800 line-through opacity-60' : 'bg-slate-50 text-slate-600'}`}>
                {orig || <span className="text-slate-300">(空行)</span>}
              </div>
              <div className={`p-2 rounded ${isChanged ? 'bg-green-50 text-green-800' : 'bg-slate-50 text-slate-600'}`}>
                {rewrit || <span className="text-slate-300">(空行)</span>}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="font-semibold text-slate-700">改写结果</h3>
          {templateName && (
            <span className="px-2 py-0.5 bg-primary-100 text-primary-700 text-xs rounded-full">
              {templateName}
            </span>
          )}
        </div>
        {result && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDiff(!showDiff)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                showDiff ? 'bg-primary-100 text-primary-700' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
              }`}
            >
              对比
            </button>
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1"
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  已复制
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  复制
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              下载
            </button>
          </div>
        )}
      </div>

      <div className="p-4">
        {isLoading ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-400">
            <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
            <p>正在智能改写中...</p>
            <p className="text-sm mt-1">AI 正在分析您的讲稿风格</p>
          </div>
        ) : result ? (
          <div className="space-y-4">
            {showDiff ? (
              <div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 mb-2 px-2">
                  <span>原文</span>
                  <span>改写后</span>
                </div>
                <div className="max-h-64 overflow-y-auto scrollbar-thin">
                  {renderDiff()}
                </div>
              </div>
            ) : (
              <div className="max-h-64 overflow-y-auto scrollbar-thin">
                <div className="p-4 bg-slate-50 rounded-lg text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {result.content}
                </div>
              </div>
            )}

            <ScoringPanel scoring={result.scoring} />
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-slate-400">
            <svg className="w-16 h-16 mb-4 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p>输入讲稿并选择模板后点击改写</p>
            <p className="text-sm mt-1">改写结果将在这里显示</p>
          </div>
        )}
      </div>
    </div>
  );
}
