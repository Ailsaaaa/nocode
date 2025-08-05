
import { motion } from 'framer-motion';
import { useDrop, DndProvider, useDrag } from 'react-dnd';
import { MessageSquare, User, Calendar, Zap, Coffee, Code, Download } from 'lucide-react';
import React, { useRef, useEffect, useState } from 'react';
import { HTML5Backend } from 'react-dnd-html5-backend';
// 格子组件
const GridItem = ({ item, index, moveItem, onClick }) => {
  const ref = useRef(null);
  
  const [{ isDragging }, drag] = useDrag({
    type: 'grid-item',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'grid-item',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveItem(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  drag(drop(ref));

  return (
    <motion.div
      ref={ref}
      className={`relative rounded-lg p-4 cursor-pointer transition-all duration-300 ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
      style={{
        backgroundColor: '#1A1A2E',
        border: '1px solid #00FFC8',
        boxShadow: '0 0 10px rgba(0, 255, 200, 0.3)',
      }}
      whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 255, 200, 0.5)' }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(item)}
    >
      <div className="flex flex-col items-center justify-center h-full">
        <div className="mb-2">{item.icon}</div>
        <h3 className="text-sm font-semibold text-center text-[#00FFC8]">{item.title}</h3>
      </div>
      
      {/* CRT扫描线效果 */}
      <div className="absolute inset-0 overflow-hidden rounded-lg">
        <div className="crt-scanline absolute top-0 left-0 right-0 h-1 bg-[#00FFC8] opacity-30 animate-move"></div>
      </div>
    </motion.div>
  );
};

// CRT撕裂效果组件
const CrtRipEffect = ({ onClose, children }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="relative w-full max-w-2xl bg-[#0D0D0F] border border-[#00FFC8] rounded-lg p-6 shadow-[0_0_30px_rgba(0,255,200,0.5)]">
        {/* CRT撕裂边框 */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className="absolute bg-[#00FFC8] opacity-20"
              style={{
                height: '1px',
                left: `${i * 20}%`,
                right: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
                transform: `skew(${i % 2 === 0 ? '-' : ''}15deg)`,
                animation: `flicker ${0.5 + i * 0.2}s infinite alternate`
              }}
            ></div>
          ))}
        </div>
        
        <button 
          className="absolute top-4 right-4 text-[#00FFC8] hover:text-white"
          onClick={onClose}
        >
          ✕
        </button>
        
        {children}
      </div>
    </motion.div>
  );
};

// STAR卡片组件
const StarCard = ({ project, onClose }) => {
  // 检查是否为"起点"项目，如果是则显示特殊内容
  const isStartPoint = project.title === '金融科技研发部测试实习生';
  
  // 检查是否为"工具"项目
  const isToolProject = project.title === '工具';

  if (isStartPoint) {
    return (
      <div className="text-[#00FFC8]">
        <h2 className="text-2xl font-bold mb-4 flex items-center">
          <Zap className="mr-2" /> {project.title}
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold flex items-center">
              <User className="mr-2" /> Situation (情境)
            </h3>
            <p>作为金融科技研发部的测试实习生，我需要在快节奏的环境中快速学习并适应各种技术挑战。</p>
          </div>
          <div>
            <h3 className="font-semibold flex items-center">
              <Code className="mr-2" /> Task (任务)
            </h3>
            <p>参与支付系统的自动化测试项目，协助开发团队确保产品质量和稳定性。</p>
          </div>
          <div>
            <h3 className="font-semibold flex items-center">
              <Calendar className="mr-2" /> Action (行动)
            </h3>
            <p>学习并应用敏捷开发流程，编写测试用例，执行手动和自动化测试，记录并跟踪缺陷。</p>
          </div>
          <div>
            <h3 className="font-semibold flex items-center">
              <Zap className="mr-2" /> Result (结果)
            </h3>
            <p>成功发现并报告了20+个关键缺陷，提升了产品的稳定性和用户体验，获得了团队的认可。</p>
          </div>
        </div>
        <div className="mt-6 flex space-x-4">
          <button className="flex items-center px-4 py-2 bg-[#1A1A2E] border border-[#00FFC8] rounded hover:bg-[#00FFC8] hover:text-black transition-colors">
            <Download className="mr-2" /> 下载海报
          </button>
          <button className="flex items-center px-4 py-2 bg-[#1A1A2E] border border-[#00FFC8] rounded hover:bg-[#00FFC8] hover:text-black transition-colors">
            <Coffee className="mr-2" /> 预约咖啡
          </button>
        </div>
      </div>
    );
  }

  if (isToolProject) {
    return (
      <div className="text-[#00FFC8]">
        <h2 className="text-2xl font-bold mb-4 flex items-center">
          <Zap className="mr-2" /> {project.title}
        </h2>
        <div className="space-y-4">
          <p>全球领先思维导图软件，先处理总分信息出图，再根据图出克执行落地的表。</p>
        </div>
        <div className="mt-6 flex space-x-4">
          <button className="flex items-center px-4 py-2 bg-[#1A1A2E] border border-[#00FFC8] rounded hover:bg-[#00FFC8] hover:text-black transition-colors">
            <Download className="mr-2" /> 下载海报
          </button>
          <button className="flex items-center px-4 py-2 bg-[#1A1A2E] border border-[#00FFC8] rounded hover:bg-[#00FFC8] hover:text-black transition-colors">
            <Coffee className="mr-2" /> 预约咖啡
          </button>
        </div>
      </div>
    );
  }

  // ... keep existing code (original StarCard implementation for other projects)
  return (
    <div className="text-[#00FFC8]">
      <h2 className="text-2xl font-bold mb-4 flex items-center">
        <Zap className="mr-2" /> {project.title}
      </h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold flex items-center">
            <User className="mr-2" /> Situation (情境)
          </h3>
          <p>{project.situation}</p>
        </div>
        <div>
          <h3 className="font-semibold flex items-center">
            <Code className="mr-2" /> Task (任务)
          </h3>
          <p>{project.task}</p>
        </div>
        <div>
          <h3 className="font-semibold flex items-center">
            <Calendar className="mr-2" /> Action (行动)
          </h3>
          <p>{project.action}</p>
        </div>
        <div>
          <h3 className="font-semibold flex items-center">
            <Zap className="mr-2" /> Result (结果)
          </h3>
          <p>{project.result}</p>
        </div>
      </div>
      <div className="mt-6 flex space-x-4">
        <button className="flex items-center px-4 py-2 bg-[#1A1A2E] border border-[#00FFC8] rounded hover:bg-[#00FFC8] hover:text-black transition-colors">
          <Download className="mr-2" /> 下载海报
        </button>
        <button className="flex items-center px-4 py-2 bg-[#1A1A2E] border border-[#00FFC8] rounded hover:bg-[#00FFC8] hover:text-black transition-colors">
          <Coffee className="mr-2" /> 预约咖啡
        </button>
      </div>
    </div>
  );
};

// 主页组件
const Index = () => {
  const [items, setItems] = useState([
    { id: 1, title: '起点', icon: <User size={24} />, content: '90秒极夜自述视频 + 电梯陈述' },
    { id: 2, title: '工具', icon: <Zap size={24} />, content: '问答模板、STAR复盘卡、长卷PNG' },
    { id: 3, title: '实战', icon: <Code size={24} />, content: '支付路由 / 风控AI / 权限重构' },
    { id: 4, title: '成长', icon: <Calendar size={24} />, content: '时间线 + 能力雷达图' },
    { id: 5, title: '对话', icon: <MessageSquare size={24} />, content: 'Calendly预约 + 访客留言' },
    { id: 6, title: '技能', icon: <Zap size={24} />, content: '敏捷教练 = 划格子 + 话事人' },
    { id: 7, title: '作品', icon: <Coffee size={24} />, content: 'FinTech解决方案案例集' },
    { id: 8, title: '联系', icon: <Download size={24} />, content: '一键下载简历 + 社交链接' },
  ]);

  const [selectedItem, setSelectedItem] = useState(null);
  const [showStarCard, setShowStarCard] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);

  const moveItem = (fromIndex, toIndex) => {
    const updatedItems = [...items];
    const [movedItem] = updatedItems.splice(fromIndex, 1);
    updatedItems.splice(toIndex, 0, movedItem);
    setItems(updatedItems);
  };

  const handleGridItemClick = (item) => {
    setSelectedItem(item);
    
    // 如果点击的是"联系"项目，则显示联系方式弹窗
    if (item.title === '联系') {
      // 使用 confirm 替代 alert 来显示邮箱
      const contactInfo = '3091577286@qq.com';
      const userConfirmed = window.confirm(`联系方式: ${contactInfo}\n\n点击确定复制到剪贴板`);
      if (userConfirmed) {
        navigator.clipboard.writeText(contactInfo).then(() => {
          // 使用 sonner toast 替代 alert
          window.dispatchEvent(new CustomEvent('toast', { detail: { message: '邮箱地址已复制到剪贴板' } }));
        }).catch(err => {
          console.error('复制失败:', err);
          window.dispatchEvent(new CustomEvent('toast', { detail: { message: '复制失败，请手动复制邮箱地址: ' + contactInfo } }));
        });
      }
      return;
    }
    
    // 如果点击的是"起点"项目，显示特殊内容
    if (item.title === '起点') {
      const startPointProject = {
        id: 0,
        title: '金融科技研发部测试实习生',
        situation: '',
        task: '',
        action: '',
        result: ''
      };
      setCurrentProject(startPointProject);
      setShowStarCard(true);
      return;
    }
    
    // 如果点击的是"对话"项目，则打开聊天窗口
    if (item.title === '对话') {
      // 我们将在页面中添加一个全局状态来控制聊天窗口
      // 这里只需要触发状态改变即可
      window.dispatchEvent(new CustomEvent('openChat'));
      return;
    }
    
    // 如果点击的是"工具"项目，显示特殊内容
    if (item.title === '工具') {
      const toolProject = {
        id: 0,
        title: '工具',
        situation: '',
        task: '',
        action: '',
        result: ''
      };
      setCurrentProject(toolProject);
      setShowStarCard(true);
      return;
    }
    
    // 如果点击的是"作品"项目，显示特殊内容
    if (item.title === '作品') {
      const portfolioProject = {
        id: 0,
        title: 'FinTech解决方案案例集',
        situation: '',
        task: '',
        action: '',
        result: ''
      };
      setCurrentProject(portfolioProject);
      setShowStarCard(true);
      return;
    }
    
    // 对于所有其他项目，显示CRT撕裂效果弹窗
    // 模拟项目数据
    const projects = [
      {
        id: 1,
        title: '支付路由优化项目',
        situation: '某大型银行支付系统面临交易成功率低的问题',
        task: '设计并实施智能支付路由算法',
        action: '引入机器学习模型，分析历史交易数据，建立动态路由策略',
        result: '交易成功率提升15%，年节省成本200万美元'
      },
      {
        id: 2,
        title: '风控AI系统重构',
        situation: '传统规则引擎无法应对新型金融欺诈模式',
        task: '构建基于深度学习的实时风控系统',
        action: '使用TensorFlow开发异常检测模型，集成到现有系统',
        result: '欺诈识别准确率提高30%，误报率降低50%'
      },
      {
        id: 3,
        title: '权限系统重构',
        situation: '企业级应用权限管理混乱，安全风险高',
        task: '重新设计RBAC权限模型并实现',
        action: '采用微服务架构，实现细粒度权限控制',
        result: '权限管理效率提升80%，安全审计通过率100%'
      }
    ];
    
    // 随机选择一个项目展示
    const randomProject = projects[Math.floor(Math.random() * projects.length)];
    setCurrentProject(randomProject);
    setShowStarCard(true);
    
    // 5秒后自动生成海报
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: '海报已生成！点击下载按钮保存' } }));
    }, 5000);
  };

  // 关闭弹窗
  const handleClose = () => {
    setShowStarCard(false);
    setSelectedItem(null);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div 
        className="min-h-screen p-8"
        style={{
          backgroundColor: '#0D0D0F',
          fontFamily: 'Inter, sans-serif',
          backgroundImage: `
            linear-gradient(rgba(0, 255, 200, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 200, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      >
        {/* 矩阵雨背景效果 */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute text-[#00FFC8] opacity-10 text-xs"
              style={{
                left: `${Math.random() * 100}%`,
                animation: `matrix-rain ${5 + Math.random() * 10}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            >
              {String.fromCharCode(0x30A0 + Math.random() * 96)}
            </div>
          ))}
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* 头部标题 */}
          <header className="text-center mb-12 pt-8">
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-4"
              style={{ 
                color: '#00FFC8',
                fontFamily: 'Oxanium, sans-serif',
                textShadow: '0 0 10px rgba(0, 255, 200, 0.7)'
              }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Ailsa，FinTech AI产品经理
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl max-w-3xl mx-auto"
              style={{ color: '#00FFC8' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              敏捷教练=划格子+话事人
            </motion.p>
          </header>

          {/* 格子容器 */}
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {items.map((item, index) => (
              <GridItem
                key={item.id}
                item={item}
                index={index}
                moveItem={moveItem}
                onClick={handleGridItemClick}
              />
            ))}
          </motion.div>

          {/* slogan */}
          <motion.div 
            className="text-center mt-16 pb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <p className="text-lg italic" style={{ color: '#00FFC8' }}>
              「在极夜矩阵里撕开混沌，把每一格金融科技难题变成可交付的未来。」
            </p>
          </motion.div>
        </div>

        {/* CRT撕裂弹窗 */}
        {showStarCard && currentProject && (
          <CrtRipEffect onClose={handleClose}>
            <StarCard project={currentProject} onClose={handleClose} />
          </CrtRipEffect>
        )}

        {/* 自定义CSS动画 */}
        <style jsx global>{`
          @keyframes matrix-rain {
            0% { 
              transform: translateY(-20px); 
              opacity: 0; 
            }
            10% { 
              opacity: 1; 
            }
            90% { 
              opacity: 0.5; 
            }
            100% { 
              transform: translateY(100vh); 
              opacity: 0; 
            }
          }
          
          @keyframes move {
            0% { transform: translateY(0); }
            100% { transform: translateY(100%); }
          }
          
          .crt-scanline {
            animation: move 8s linear infinite;
          }
          
          @keyframes flicker {
            0% { opacity: 0.1; }
            100% { opacity: 0.3; }
          }
          
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
          
          .floating {
            animation: float 3s ease-in-out infinite;
          }
          
          @import url('https://fonts.googleapis.com/css2?family=Oxanium:wght@600&display=swap');
        `}</style>
      </div>
    </DndProvider>
  );
};

export default Index;
