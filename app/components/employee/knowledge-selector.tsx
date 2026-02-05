'use client'

import { useState, useEffect } from 'react'
import { useAppContext } from '@/context/app-context'
import { fetchDatasets } from '@/service/datasets'
import type { Dataset } from '@/models/datasets'

// 简单SVG图标组件
const BookOpenIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
)

const UsersIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
)

const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
)

interface KnowledgeSelectorProps {
  value: string[]
  onChange: (value: string[]) => void
}

export default function KnowledgeSelector({ value, onChange }: KnowledgeSelectorProps) {
  const { currentWorkspace } = useAppContext()
  const [personalDatasets, setPersonalDatasets] = useState<Dataset[]>([])
  const [publicDatasets, setPublicDatasets] = useState<Dataset[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // 加载知识库列表
  useEffect(() => {
    const loadDatasets = async () => {
      setIsLoading(true)
      try {
        const personalRes = await fetchDatasets({
          url: '/datasets',
          params: { page: 1, limit: 100 },
        })
        
        const allDatasets = personalRes.data || []
        const personal = allDatasets.filter((d: Dataset) => d.permission === 'only_me')
        const publicKb = allDatasets.filter((d: Dataset) => d.permission === 'all_team_members')
        
        setPersonalDatasets(personal)
        setPublicDatasets(publicKb)
      } catch (error) {
        console.error('Failed to load datasets:', error)
      } finally {
        setIsLoading(false)
      }
    }

    if (currentWorkspace) {
      loadDatasets()
    }
  }, [currentWorkspace])

  const toggleDataset = (datasetId: string) => {
    if (value.includes(datasetId)) {
      onChange(value.filter(id => id !== datasetId))
    } else {
      onChange([...value, datasetId])
    }
  }

  if (isLoading) {
    return <div className="text-sm text-gray-500">加载中...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-900">选择知识库</h3>
        <a 
          href="/knowledge-base" 
          className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <PlusIcon className="h-4 w-4" />
          创建知识库
        </a>
      </div>

      <div className="space-y-4">
        {/* 公共知识库 */}
        {publicDatasets.length > 0 && (
          <div>
            <h4 className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
              <UsersIcon className="h-3 w-3" />
              公共知识库
            </h4>
            <div className="flex flex-wrap gap-2">
              {publicDatasets.map((dataset) => (
                <button
                  key={dataset.id}
                  onClick={() => toggleDataset(dataset.id)}
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm transition-colors ${
                    value.includes(dataset.id) 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {value.includes(dataset.id) && <CheckIcon className="h-3 w-3" />}
                  {dataset.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 个人知识库 */}
        {personalDatasets.length > 0 && (
          <div>
            <h4 className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-500">
              <BookOpenIcon className="h-3 w-3" />
              个人知识库
            </h4>
            <div className="flex flex-wrap gap-2">
              {personalDatasets.map((dataset) => (
                <button
                  key={dataset.id}
                  onClick={() => toggleDataset(dataset.id)}
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm transition-colors ${
                    value.includes(dataset.id) 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {value.includes(dataset.id) && <CheckIcon className="h-3 w-3" />}
                  {dataset.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 空状态 */}
        {publicDatasets.length === 0 && personalDatasets.length === 0 && (
          <div className="text-sm text-gray-500">
            暂无知识库，请先创建一个
          </div>
        )}
      </div>

      {value.length > 0 && (
        <div className="text-xs text-gray-500">
          已选择 {value.length} 个知识库
        </div>
      )}
    </div>
  )
}
