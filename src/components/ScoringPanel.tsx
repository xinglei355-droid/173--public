import type { Scoring } from '../types';

interface ScoringPanelProps {
  scoring: Scoring;
}

export function ScoringPanel({ scoring }: ScoringPanelProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-blue-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const getScoreText = (score: number) => {
    if (score >= 90) return '优秀';
    if (score >= 80) return '良好';
    if (score >= 70) return '中等';
    return '待改进';
  };

  const dimensions = [
    { key: 'clarity', label: '清晰度', icon: '👁️', desc: '表达是否清晰易懂' },
    { key: 'engagement', label: '吸引力', icon: '✨', desc: '能否引起听众兴趣' },
    { key: 'structure', label: '结构性', icon: '📐', desc: '逻辑是否严谨有序' },
  ] as const;

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-slate-700 flex items-center gap-2">
          <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          质量评分
        </h4>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-slate-800">{scoring.overall}</span>
          <span className="text-sm text-slate-500">/ 100</span>
          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
            scoring.overall >= 80 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
          }`}>
            {getScoreText(scoring.overall)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {dimensions.map((dim) => {
          const score = scoring[dim.key];
          return (
            <div key={dim.key} className="group">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{dim.icon}</span>
                  <span className="text-sm font-medium text-slate-600">{dim.label}</span>
                  <span className="text-xs text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {dim.desc}
                  </span>
                </div>
                <span className="text-sm font-semibold text-slate-700">{score}</span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${getScoreColor(score)}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200">
        <p className="text-xs text-slate-500">
          💡 评分基于模拟 AI 分析，仅供参考。建议结合实际教学场景调整。
        </p>
      </div>
    </div>
  );
}
