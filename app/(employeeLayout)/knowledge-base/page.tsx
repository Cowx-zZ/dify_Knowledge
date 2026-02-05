'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, BookOpen, Users, Settings, Trash2, FileText } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/app/components/base/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/base/card'
import Badge from '@/app/components/base/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/base/tabs'
import { useAppContext } from '@/context/app-context'
import { fetchDatasets } from '@/service/datasets'
import type { Dataset } from '@/models/datasets'

export default function KnowledgeBasePage() {
  const { t } = useTranslation()
  const { userProfile, isCurrentWorkspaceManager } = useAppContext()
  const [personalDatasets, setPersonalDatasets] = useState<Dataset[]>([])
  const [publicDatasets, setPublicDatasets] = useState<Dataset[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadDatasets()
  }, [userProfile])

  const loadDatasets = async () => {
    setIsLoading(true)
    try {
      const res = await fetchDatasets({
        url: '/datasets',
        params: { page: 1, limit: 100 },
      })
      
      const allDatasets = res.data || []
      setPersonalDatasets(allDatasets.filter((d: Dataset) => d.permission === 'only_me'))
      setPublicDatasets(allDatasets.filter((d: Dataset) => d.permission === 'all_team_members'))
    } catch (error) {
      console.error('Failed to load datasets:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('employee.knowledgeBaseManagement')}</h1>
        <Link href="/datasets/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            {t('employee.createKnowledgeBase')}
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="personal" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            {t('employee.personalKnowledgeBase')}
            <Badge variant="secondary" className="ml-2">{personalDatasets.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="public" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {t('employee.publicKnowledgeBase')}
            <Badge variant="secondary" className="ml-2">{publicDatasets.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <DatasetList 
            datasets={personalDatasets} 
            isLoading={isLoading}
            type="personal"
          />
        </TabsContent>

        <TabsContent value="public">
          <DatasetList 
            datasets={publicDatasets} 
            isLoading={isLoading}
            type="public"
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface DatasetListProps {
  datasets: Dataset[]
  isLoading: boolean
  type: 'personal' | 'public'
}

function DatasetList({ datasets, isLoading, type }: DatasetListProps) {
  const { t } = useTranslation()

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-muted-foreground">{t('common.loading')}</div>
      </div>
    )
  }

  if (datasets.length === 0) {
    return (
      <Card>
        <CardContent className="flex h-64 flex-col items-center justify-center">
          <BookOpen className="mb-4 h-12 w-12 text-muted-foreground" />
          <p className="text-muted-foreground">
            {type === 'personal' 
              ? t('employee.noPersonalKnowledgeBase') 
              : t('employee.noPublicKnowledgeBase')}
          </p>
          <Link href="/datasets/create" className="mt-4">
            <Button variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              {t('employee.createFirst')}
            </Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {datasets.map((dataset) => (
        <Card key={dataset.id} className="cursor-pointer transition-shadow hover:shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg">{dataset.name}</CardTitle>
              <div className="flex gap-2">
                <Link href={`/datasets/${dataset.id}`}>
                  <Button variant="ghost" size="icon">
                    <Settings className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <CardDescription className="line-clamp-2">
              {dataset.description || t('employee.noDescription')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  {dataset.document_count || 0} {t('employee.documents')}
                </span>
                <span>
                  {dataset.word_count || 0} {t('employee.words')}
                </span>
              </div>
              <Badge variant={dataset.indexing_status === 'completed' ? 'default' : 'secondary'}>
                {dataset.indexing_status === 'completed' 
                  ? t('employee.available') 
                  : t('employee.processing')}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
