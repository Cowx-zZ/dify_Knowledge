'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Settings, Bot, Database, Sparkles, Check, AlertCircle } from 'lucide-react'
import { Button } from '@/app/components/base/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/base/card'
import Badge from '@/app/components/base/badge'
import Alert from '@/app/components/base/alert'
import { useAppContext } from '@/context/app-context'

interface ModelConfig {
  type: string
  label: string
  icon: React.ReactNode
  provider: string
  model: string
  description: string
}

export default function ModelSettingsPage() {
  const { t } = useTranslation()
  const { currentWorkspace } = useAppContext()
  const [configs, setConfigs] = useState<ModelConfig[]>([
    {
      type: 'llm',
      label: t('employee.llmModel'),
      icon: <Bot className="h-5 w-5" />,
      provider: '',
      model: '',
      description: t('employee.llmModelDesc'),
    },
    {
      type: 'embedding',
      label: t('employee.embeddingModel'),
      icon: <Database className="h-5 w-5" />,
      provider: '',
      model: '',
      description: t('employee.embeddingModelDesc'),
    },
    {
      type: 'rerank',
      label: t('employee.rerankModel'),
      icon: <Sparkles className="h-5 w-5" />,
      provider: '',
      model: '',
      description: t('employee.rerankModelDesc'),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [availableModels, setAvailableModels] = useState<Record<string, any[]>>({})

  useEffect(() => {
    loadCurrentConfig()
    loadAvailableModels()
  }, [currentWorkspace])

  const loadCurrentConfig = async () => {
    setIsLoading(true)
    try {
      // TODO: 调用API获取当前默认模型配置
      // const res = await consoleQuery.console.workspace.defaultModels.list()
      
      // Mock数据
      setConfigs([
        {
          type: 'llm',
          label: t('employee.llmModel'),
          icon: <Bot className="h-5 w-5" />,
          provider: 'openai',
          model: 'gpt-4',
          description: t('employee.llmModelDesc'),
        },
        {
          type: 'embedding',
          label: t('employee.embeddingModel'),
          icon: <Database className="h-5 w-5" />,
          provider: 'openai',
          model: 'text-embedding-3-large',
          description: t('employee.embeddingModelDesc'),
        },
        {
          type: 'rerank',
          label: t('employee.rerankModel'),
          icon: <Sparkles className="h-5 w-5" />,
          provider: 'cohere',
          model: 'rerank-v3.5',
          description: t('employee.rerankModelDesc'),
        },
      ])
    } catch (error) {
      console.error('Failed to load model config:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const loadAvailableModels = async () => {
    // TODO: 调用API获取可用模型列表
    // Mock数据
    setAvailableModels({
      llm: [
        { provider: 'openai', model: 'gpt-4', name: 'GPT-4' },
        { provider: 'openai', model: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
        { provider: 'openai', model: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' },
        { provider: 'anthropic', model: 'claude-3-opus', name: 'Claude 3 Opus' },
        { provider: 'anthropic', model: 'claude-3-sonnet', name: 'Claude 3 Sonnet' },
      ],
      embedding: [
        { provider: 'openai', model: 'text-embedding-3-large', name: 'text-embedding-3-large' },
        { provider: 'openai', model: 'text-embedding-3-small', name: 'text-embedding-3-small' },
      ],
      rerank: [
        { provider: 'cohere', model: 'rerank-v3.5', name: 'Cohere Rerank v3.5' },
        { provider: 'jina', model: 'jina-reranker-v1', name: 'Jina Reranker' },
      ],
    })
  }

  const handleModelChange = (type: string, provider: string, model: string) => {
    setConfigs(prev => prev.map(config => 
      config.type === type 
        ? { ...config, provider, model }
        : config
    ))
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // TODO: 调用API保存模型配置
      console.log('Saving config:', configs)
      // await consoleQuery.console.workspace.defaultModels.update(configs)
      alert(t('employee.saveSuccess'))
    } catch (error) {
      console.error('Failed to save:', error)
      alert(t('employee.saveFailed'))
    } finally {
      setIsSaving(false)
    }
  }

  const allConfigured = configs.every(c => c.provider && c.model)

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{t('employee.modelSettings')}</h1>
        <p className="text-muted-foreground">{t('employee.modelSettingsDesc')}</p>
      </div>

      {!allConfigured && (
        <Alert className="mb-6" type="destructive">
          <AlertCircle className="h-4 w-4" />
          <span>{t('employee.modelNotConfigured')}</span>
        </Alert>
      )}

      <div className="grid gap-6">
        {configs.map((config) => (
          <Card key={config.type}>
            <CardHeader>
              <div className="flex items-center gap-2">
                {config.icon}
                <CardTitle>{config.label}</CardTitle>
                {config.provider && config.model && (
                  <Badge variant="default" className="ml-2">
                    <Check className="mr-1 h-3 w-3" />
                    {t('employee.configured')}
                  </Badge>
                )}
              </div>
              <CardDescription>{config.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t('employee.provider')}</label>
                  <select
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={config.provider}
                    onChange={(e) => {
                      const provider = e.target.value
                      const defaultModel = availableModels[config.type]?.find(
                        (m: any) => m.provider === provider
                      )?.model || ''
                      handleModelChange(config.type, provider, defaultModel)
                    }}
                  >
                    <option value="">{t('employee.selectProvider')}</option>
                    {Array.from(new Set(availableModels[config.type]?.map((m: any) => m.provider) || [])).map(
                      (provider: string) => (
                        <option key={provider} value={provider}>
                          {provider.toUpperCase()}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t('employee.model')}</label>
                  <select
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={config.model}
                    onChange={(e) => handleModelChange(config.type, config.provider, e.target.value)}
                    disabled={!config.provider}
                  >
                    <option value="">{t('employee.selectModel')}</option>
                    {availableModels[config.type]
                      ?.filter((m: any) => m.provider === config.provider)
                      .map((model: any) => (
                        <option key={model.model} value={model.model}>
                          {model.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} disabled={isSaving || !allConfigured}>
          <Settings className="mr-2 h-4 w-4" />
          {isSaving ? t('common.saving') : t('employee.saveSettings')}
        </Button>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{t('employee.currentConfig')}</CardTitle>
          <CardDescription>{t('employee.currentConfigDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            {configs.map((config) => (
              <div key={config.type} className="flex items-center justify-between">
                <span className="font-medium">{config.label}:</span>
                <span className="text-muted-foreground">
                  {config.provider && config.model 
                    ? `${config.provider} / ${config.model}`
                    : t('employee.notConfigured')}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
