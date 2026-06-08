import { useState, useCallback } from 'react';
import { InputArea } from './components/InputArea';
import { TemplateSelector } from './components/TemplateSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { HistoryPanel } from './components/HistoryPanel';
import { templates } from './data/templates';
import { mockRewrite, simulateDelay } from './utils/mockRewriter';
import { saveToHistory, generateId } from './utils/storage';
import type { RewriteResult, RewriteHistory } from './types';

function App() {
  const [inputContent, setInputContent] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('formal');
  const [result, setResult] = useState<RewriteResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [historyRefresh, setHistoryRefresh] = useState(0);

  const handleRewrite = async () => {
    if (!inputContent.trim()) {
      alert('请先输入讲稿内容');
      return;
    }

    setIsLoading(true);
    setResult(null);

    await simulateDelay(1500);

    const rewriteResult = mockRewrite(inputContent, selectedTemplate);
    setResult(rewriteResult);

    const historyItem: RewriteHistory = {
      id: generateId(),
      originalContent: inputContent,
      rewrittenContent: rewriteResult.content,
      templateId: selectedTemplate,
      templateName: templates.find(t => t.id === selectedTemplate)?.name || '未知模板',
      timestamp: Date.now(),
      scoring: rewriteResult.scoring
    };

    saveToHistory(historyItem);
    setHistoryRefresh(prev => prev + 1);
    setIsLoading(false);
  };

  const handleReset = useCallback(() => {
    if (inputContent && !confirm('确定要清空当前内容吗？')) {
      return;
    }
    setInputContent('');
    setResult(null);
  }, [inputContent]);

  const handleHistorySelect = (item: RewriteHistory) => {
    setInputContent(item.originalContent);
    setSelectedTemplate(item.templateId);
    setResult({
      content: item.rewrittenContent,
      scoring: item.scoring
    });
  };

  const selectedTemplateName = templates.find(t => t.id === selectedTemplate)?.name || '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white text-xl shadow-lg">
                ✍️
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">课程讲稿改写练习器</h1>
                <p className="text-sm text-slate-500">AI 驱动的讲稿优化工具</p>
              </div>
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Input */}
          <div className="lg:col-span-5 space-y-6">
            <InputArea
              value={inputContent}
              onChange={setInputContent}
              onReset={handleReset}
            />

            {/* Rewrite Button */}
            <button
              onClick={handleRewrite}
              disabled={isLoading || !inputContent.trim()}
              className="w-full py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 disabled:from-slate-300 disabled:to-slate-400 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/30 disabled:shadow-none transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  改写中...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  开始改写
                </>
              )}
            </button>

            <HistoryPanel
              onSelect={handleHistorySelect}
              refreshTrigger={historyRefresh}
            />
          </div>

          {/* Middle Column - Template */}
          <div className="lg:col-span-3">
            <TemplateSelector
              selectedId={selectedTemplate}
              onSelect={setSelectedTemplate}
            />
          </div>

          {/* Right Column - Result */}
          <div className="lg:col-span-4">
            <ResultDisplay
              originalContent={inputContent}
              result={result}
              isLoading={isLoading}
              templateName={selectedTemplateName}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>© 2024 课程讲稿改写练习器 - 本地 AI 模拟工具</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                本地运行
              </span>
              <span>无需联网</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
