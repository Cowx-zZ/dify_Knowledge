'use client'

import { useState, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import KnowledgeSelector from '@/app/components/employee/knowledge-selector'
import ChatInterface from '@/app/components/employee/chat-interface'
import { useAppContext } from '@/context/app-context'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const { t } = useTranslation()
  const { currentWorkspace } = useAppContext()
  const [selectedDatasets, setSelectedDatasets] = useState<string[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [isRunning, setIsRunning] = useState(false)

  // 获取预设工作流应用
  useEffect(() => {
    // TODO: 加载员工预设工作流应用
    console.log('Current workspace:', currentWorkspace)
  }, [currentWorkspace])

  const handleSendMessage = useCallback(async (message: string) => {
    if (!message.trim()) return

    // 添加用户消息
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMessage])
    setIsRunning(true)

    // TODO: 调用后端API
    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 添加助手回复（模拟）
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: `这是模拟回复。您选择了 ${selectedDatasets.length} 个知识库，问题是：${message}`,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, assistantMessage])
    setIsRunning(false)
  }, [selectedDatasets])

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-gray-50">
      {/* 知识库选择器 */}
      <div className="border-b bg-white px-4 py-3 shadow-sm">
        <KnowledgeSelector
          value={selectedDatasets}
          onChange={setSelectedDatasets}
        />
      </div>

      {/* 聊天界面 */}
      <div className="flex-1 overflow-hidden">
        <ChatInterface
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isRunning}
        />
      </div>
    </div>
  )
}
