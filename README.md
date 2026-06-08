# 课程讲稿改写练习器

一个基于 React + TypeScript + Tailwind CSS 构建的本地 AI 模拟工具，帮助教师和学生改写课程讲稿，支持多种模板风格、评分系统和历史记录功能。

## 功能特性

### 核心模块
- **输入区**：支持长文本输入，实时字数统计，提供示例讲稿，支持清空重置
- **模板选择**：5 种改写风格模板（正式严谨、生动活泼、简洁明了、学术深度、互动引导）
- **模拟改写**：本地模拟 AI 改写，无需调用真实付费 API
- **结果展示**：显示改写结果，支持原文对比、复制、下载
- **评分系统**：多维度评分（清晰度、吸引力、结构性、综合评分）
- **历史记录**：自动保存改写历史，支持查看、删除、导出、导入

### 技术特点
- 纯前端项目，无需后端服务
- 数据使用 localStorage 本地存储
- 支持历史记录 JSON 导入/导出
- 响应式设计，支持桌面和移动端

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS 3
- **存储**: localStorage

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:5173（或其他可用端口）

### 构建生产版本
```bash
npm run build
```

## 项目结构

```
/
├── src/
│   ├── components/          # React 组件
│   │   ├── InputArea.tsx    # 输入区组件
│   │   ├── TemplateSelector.tsx  # 模板选择组件
│   │   ├── ResultDisplay.tsx     # 结果展示组件
│   │   ├── ScoringPanel.tsx      # 评分面板组件
│   │   └── HistoryPanel.tsx      # 历史记录组件
│   ├── data/
│   │   └── templates.ts     # 模板和示例数据
│   ├── types/
│   │   └── index.ts         # TypeScript 类型定义
│   ├── utils/
│   │   ├── mockRewriter.ts  # 模拟改写逻辑
│   │   └── storage.ts       # localStorage 操作
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
├── index.html
├── package.json
├── tailwind.config.js       # Tailwind 配置
├── postcss.config.js        # PostCSS 配置
└── tsconfig.json            # TypeScript 配置
```

## 使用说明

1. **输入讲稿**：在左侧输入区输入或粘贴您的课程讲稿内容，或点击"示例"选择预设讲稿
2. **选择模板**：在中间选择想要的改写风格模板
3. **开始改写**：点击"开始改写"按钮，等待 1.5 秒模拟处理
4. **查看结果**：在右侧查看改写后的内容和评分
5. **对比差异**：点击"对比"按钮查看原文和改写后的差异
6. **保存导出**：改写结果自动保存到历史记录，可导出 JSON 文件

## Docker 部署

构建 Docker 镜像：

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

构建并运行：
```bash
docker build -t course-rewriter .
docker run -p 8080:80 course-rewriter
```

## 后续扩展建议

1. **真实 AI 集成**：接入 OpenAI、Claude 等真实 AI API
2. **更多模板**：增加更多改写风格，如幽默风趣、故事化、数据驱动等
3. **批量处理**：支持上传文档批量改写
4. **协作功能**：支持团队共享模板和历史记录
5. **语音输入**：集成语音识别，支持语音输入讲稿
6. **导出格式**：支持导出为 Word、PDF 等格式
7. **主题切换**：支持暗黑模式

## 许可证

MIT License
