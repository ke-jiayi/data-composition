import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'remixicon/fonts/remixicon.css';
import App from './App.tsx'
import { seedPresetData } from './utils/db'

// Initialize theme before render to prevent flash
const storedTheme = localStorage.getItem('theme');
const initialTheme = storedTheme === 'dark' ? 'dark' : 'light';
if (initialTheme === 'light') {
  document.documentElement.classList.add('light');
  document.documentElement.classList.remove('dark');
} else {
  document.documentElement.classList.add('dark');
  document.documentElement.classList.remove('light');
}

function bootstrap() {
  // 先渲染首屏，种子数据不再阻塞首屏
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  // 演示数据预置完成后广播事件，通知页面刷新列表
  seedPresetData().then((seeded) => {
    if (!seeded) return;
    (window as unknown as { __portfolioSeeded?: boolean }).__portfolioSeeded = true;
    window.dispatchEvent(new Event('portfolio:seeded'));
  }).catch(() => {});
}

bootstrap();
