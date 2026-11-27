import React from 'react';
import { createRoot } from 'react-dom/client';

import { MyNavMenu } from './NavBar';
import './input.css';

interface ContentProps {
    children?: React.ReactNode;
}

const Content: React.FC<ContentProps> = ({children}) => {
return (
    <div className="site-content">
    {children}
    </div>
);
}

const Poems: React.FC = () => (
    <>
        <h1>诗与代码</h1>
        <h2>Poems and Code</h2>
        <h3>Nov 16, 2023</h3>
        <p>跑车再快登不上月球</p>
        <p>爱你再久死亡是共同终点</p>
        <p>摩尔定律也受物理限制</p>
        <p>能源守恒</p>
        <p>何况是转瞬即逝的那点悸动</p>
        <p>世界毁灭无需智能</p>
        <p>他人即地狱</p>
        <p>我在人间笑看风声</p>
        <p>潮起潮落 飞猪坠落</p>
        <p>— 《人工智能》 Danqi Liao</p>
        <br />
        <h3>Dec 12, 2023</h3>
        <p>模型复几何</p>
        <p>巨蟒吞千色</p>
        <p>功尽孤舟寒</p>
        <p>万径无归宗</p>
        <p>— 《深度学习》 Danqi Liao</p>
    </>
);

const App: React.FC = () => {
    return (
        <div className="flex justify-center min-h-screen font-helvetica">
        <div className="academic-page">
        <MyNavMenu />
        <Content>
            <Poems />
        </Content>
        </div>
        </div>
    )
};
  
const domNode = document.getElementById('app');
const root = createRoot(domNode);
root.render(<App />);
