import type { RewriteResult, Scoring } from '../types';

const formalPhrases = [
  '综上所述', '由此可见', '值得注意的是', '从理论上讲',
  '研究表明', '实践证明', '从根本上说', '总体而言'
];

const vividPhrases = [
  '想象一下', '你知道吗', '让我告诉你', '惊喜的是',
  '有趣的是', '令人兴奋的是', '打个比方', '就像'
];

const academicPhrases = [
  '根据相关研究', '实验数据表明', '从学术角度分析',
  '理论基础显示', '实证研究证实', '文献综述指出'
];

const interactivePhrases = [
  '大家想一想', '你们觉得呢', '请举手告诉我',
  '我们来做个小测试', '谁能分享一下', '让我们一起'
];

function generateScoring(templateId: string): Scoring {
  const baseScores = {
    formal: { clarity: 85, engagement: 70, structure: 90 },
    vivid: { clarity: 80, engagement: 95, structure: 75 },
    concise: { clarity: 90, engagement: 65, structure: 85 },
    academic: { clarity: 88, engagement: 60, structure: 92 },
    interactive: { clarity: 82, engagement: 93, structure: 78 }
  };
  
  const base = baseScores[templateId as keyof typeof baseScores] || { clarity: 80, engagement: 80, structure: 80 };
  const randomVariation = () => Math.floor(Math.random() * 10) - 5;
  
  const clarity = Math.min(100, Math.max(60, base.clarity + randomVariation()));
  const engagement = Math.min(100, Math.max(60, base.engagement + randomVariation()));
  const structure = Math.min(100, Math.max(60, base.structure + randomVariation()));
  const overall = Math.round((clarity + engagement + structure) / 3);
  
  return { clarity, engagement, structure, overall };
}

function rewriteFormal(content: string): string {
  const sentences = content.split(/([。！？\n]+)/);
  let result = '';
  let phraseIndex = 0;
  
  for (let i = 0; i < sentences.length; i += 2) {
    const sentence = sentences[i];
    const punctuation = sentences[i + 1] || '';
    
    if (sentence && sentence.trim().length > 10 && Math.random() > 0.6) {
      result += formalPhrases[phraseIndex % formalPhrases.length] + '，' + sentence.trim() + punctuation;
      phraseIndex++;
    } else {
      result += sentence + punctuation;
    }
  }
  
  return result
    .replace(/大家好/g, '各位好')
    .replace(/聊聊/g, '探讨')
    .replace(/比如说/g, '例如')
    .replace(/就是/g, '即')
    .replace(/的东西/g, '的事物');
}

function rewriteVivid(content: string): string {
  const sentences = content.split(/([。！？\n]+)/);
  let result = '';
  let phraseIndex = 0;
  
  for (let i = 0; i < sentences.length; i += 2) {
    const sentence = sentences[i];
    const punctuation = sentences[i + 1] || '';
    
    if (sentence && sentence.trim().length > 5) {
      if (i === 0) {
        result += vividPhrases[0] + '：' + sentence.trim() + punctuation;
      } else if (Math.random() > 0.7) {
        result += vividPhrases[phraseIndex % vividPhrases.length] + '，' + sentence.trim() + punctuation;
        phraseIndex++;
      } else {
        result += sentence + punctuation;
      }
    } else {
      result += sentence + punctuation;
    }
  }
  
  return result
    .replace(/非常重要/g, '超级重要')
    .replace(/很好/g, '棒极了')
    .replace(/很多/g, '一大波')
    .replace(/学习/g, 'get新技能');
}

function rewriteConcise(content: string): string {
  return content
    .replace(/大家好，今天我们来聊聊/g, '今天分享')
    .replace(/比如说，/g, '')
    .replace(/经过学习后/g, '学习后')
    .replace(/基本上/g, '')
    .replace(/其实/g, '')
    .replace(/我觉得/g, '')
    .replace(/可能/g, '')
    .replace(/非常/g, '很')
    .replace(/各种各样的/g, '各类')
    .replace(/进行了/g, '')
    .replace(/对于/g, '对')
    .replace(/来说/g, '')
    .split('\n')
    .filter(line => line.trim())
    .join('\n');
}

function rewriteAcademic(content: string): string {
  const sentences = content.split(/([。！？\n]+)/);
  let result = '';
  let phraseIndex = 0;
  
  for (let i = 0; i < sentences.length; i += 2) {
    const sentence = sentences[i];
    const punctuation = sentences[i + 1] || '';
    
    if (sentence && sentence.trim().length > 8 && Math.random() > 0.5) {
      result += academicPhrases[phraseIndex % academicPhrases.length] + '，' + sentence.trim() + punctuation;
      phraseIndex++;
    } else {
      result += sentence + punctuation;
    }
  }
  
  return result
    .replace(/大家好/g, '各位学者')
    .replace(/聊聊/g, '探讨')
    .replace(/技术/g, '技术体系')
    .replace(/学习/g, '习得')
    .replace(/规律/g, '内在机理')
    .replace(/很多/g, '大量')
    .replace(/比如说/g, '以...为例');
}

function rewriteInteractive(content: string): string {
  const paragraphs = content.split('\n').filter(p => p.trim());
  let result = '';
  let phraseIndex = 0;
  
  paragraphs.forEach((para, index) => {
    if (index === 0) {
      result += para + '\n\n';
    } else if (para.trim()) {
      result += para + '\n';
      if (Math.random() > 0.5 && phraseIndex < interactivePhrases.length) {
        result += '【互动】' + interactivePhrases[phraseIndex] + '\n\n';
        phraseIndex++;
      }
    }
  });
  
  return result
    .replace(/今天/g, '今天')
    .replace(/我们/g, '我们一起')
    .replace(/看看/g, '看看，大家准备好了吗')
    .replace(/学习/g, '体验学习')
    .replace(/记住/g, '请大家记住')
    .replace(/希望/g, '期待');
}

export function mockRewrite(content: string, templateId: string): RewriteResult {
  let rewrittenContent = '';
  
  switch (templateId) {
    case 'formal':
      rewrittenContent = rewriteFormal(content);
      break;
    case 'vivid':
      rewrittenContent = rewriteVivid(content);
      break;
    case 'concise':
      rewrittenContent = rewriteConcise(content);
      break;
    case 'academic':
      rewrittenContent = rewriteAcademic(content);
      break;
    case 'interactive':
      rewrittenContent = rewriteInteractive(content);
      break;
    default:
      rewrittenContent = content;
  }
  
  const scoring = generateScoring(templateId);
  
  return {
    content: rewrittenContent,
    scoring
  };
}

export function simulateDelay(ms: number = 1500): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
