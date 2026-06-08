import { useState, useEffect } from 'react';
import type { RewriteHistory } from '../types';
import { getHistory, deleteHistoryItem, clearHistory, exportHistory, importHistory } from '../utils/storage';

interface HistoryPanelProps {
  onSelect: (item: RewriteHistory) => void;
  refreshTrigger: number;
}

export function HistoryPanel({ onSelect, refreshTrigger }: HistoryPanelProps) {
  const [history, setHistory] = useState<RewriteHistory[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [importError, setImportError] = useState('');

  useEffect(() => {
    setHistory(getHistory());
  }, [refreshTrigger]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteHistoryItem(id);
    setHistory(getHistory());
  };

  const handleClear = () => {
    if (confirm('确定要清空所有历史记录吗？此操作不可撤销。')) {
      clearHistory();
      setHistory([]);
    }
  };

  const handleExport = () => {
    const data = exportHistory();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `讲稿改写历史_${new Date().toLocaleDateString()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (importHistory(content)) {
          setHistory(getHistory());
          setImportError('');
          alert('导入成功！');
        } else {
          setImportError('导入失败：文件格式不正确');
        }
      };
      reader.readAsText(file);
    }
    e.target.value = '';
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPreviewText = (text: string, maxLength: number = 50) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between hover:bg-slate-100 transition-colors"
      >
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="font-semibold text-slate-700">历史记录</h3>
          {history.length > 0 && (
            <span className="px-2 py-0.5 bg-slate-200 text-slate-600 text-xs rounded-full">
              {history.length}
            </span>
          )}
        </div>
        <svg
          className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isExpanded && (
        <div className="p-4">
          {history.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <svg className="w-12 h-12 mx-auto mb-3 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">暂无历史记录</p>
              <p className="text-xs mt-1">改写后的讲稿将自动保存</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-3">
                <button
                  onClick={handleExport}
                  className="px-3 py-1.5 text-xs text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors flex items-center gap-1"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  导出
                </button>
                <label className="px-3 py-1.5 text-xs text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors flex items-center gap-1 cursor-pointer">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  导入
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={handleClear}
                  className="px-3 py-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors ml-auto"
                >
                  清空
                </button>
              </div>

              {importError && (
                <div className="mb-3 p-2 bg-red-50 text-red-600 text-xs rounded-lg">
                  {importError}
                </div>
              )}

              <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin">
                {history.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onSelect(item)}
                    className="p-3 bg-slate-50 rounded-lg hover:bg-primary-50 hover:border-primary-200 border border-transparent transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-primary-600 bg-primary-100 px-2 py-0.5 rounded">
                            {item.templateName}
                          </span>
                          <span className="text-xs text-slate-400">{formatDate(item.timestamp)}</span>
                        </div>
                        <p className="text-sm text-slate-600 truncate">
                          {getPreviewText(item.originalContent)}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-slate-500">综合评分: {item.scoring.overall}</span>
                          <div className="flex gap-1">
                            {Object.entries(item.scoring)
                              .filter(([key]) => key !== 'overall')
                              .map(([key, value]) => (
                                <span
                                  key={key}
                                  className="text-xs px-1.5 py-0.5 bg-white rounded text-slate-500"
                                >
                                  {key === 'clarity' ? '清' : key === 'engagement' ? '吸' : '结'}:{value}
                                </span>
                              ))}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={(e) => handleDelete(item.id, e)}
                        className="p-1 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
