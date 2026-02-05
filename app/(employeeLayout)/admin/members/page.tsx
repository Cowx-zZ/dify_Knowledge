'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Users, Plus, Mail, Shield, User, Trash2, MoreHorizontal } from 'lucide-react'
import { Button } from '@/app/components/base/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/base/card'
import Input from '@/app/components/base/input'
import Badge from '@/app/components/base/badge'
import CustomDialog from '@/app/components/base/dialog'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/app/components/base/dropdown-menu'
import { useAppContext } from '@/context/app-context'
import type { Member } from '@/models/common'

export default function MembersPage() {
  const { t } = useTranslation()
  const { currentWorkspace } = useAppContext()
  const [members, setMembers] = useState<Member[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<'admin' | 'normal'>('normal')
  const [showInviteDialog, setShowInviteDialog] = useState(false)

  useEffect(() => {
    loadMembers()
  }, [currentWorkspace])

  const loadMembers = async () => {
    setIsLoading(true)
    try {
      // TODO: 调用API获取成员列表
      // const res = await consoleQuery.console.workspace.members.list()
      // setMembers(res.data || [])
      
      // Mock数据用于展示
      setMembers([
        {
          id: '1',
          name: '管理员',
          email: 'admin@company.com',
          role: 'owner',
          avatar_url: '',
          created_at: new Date().toISOString(),
        },
        {
          id: '2',
          name: '张三',
          email: 'zhangsan@company.com',
          role: 'normal',
          avatar_url: '',
          created_at: new Date().toISOString(),
        },
      ])
    } catch (error) {
      console.error('Failed to load members:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInvite = async () => {
    // TODO: 调用API邀请成员
    console.log('Invite:', inviteEmail, inviteRole)
    setInviteEmail('')
    setShowInviteDialog(false)
  }

  const handleRemoveMember = async (memberId: string) => {
    // TODO: 调用API移除成员
    console.log('Remove member:', memberId)
  }

  const handleChangeRole = async (memberId: string, newRole: string) => {
    // TODO: 调用API修改角色
    console.log('Change role:', memberId, newRole)
  }

  const getRoleBadge = (role: string) => {
    const roleMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
      owner: { label: t('employee.roleOwner'), variant: 'default' },
      admin: { label: t('employee.roleAdmin'), variant: 'secondary' },
      normal: { label: t('employee.roleNormal'), variant: 'outline' },
    }
    const config = roleMap[role] || { label: role, variant: 'outline' }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{t('employee.memberManagement')}</h1>
          <p className="text-muted-foreground">{t('employee.memberManagementDesc')}</p>
        </div>
        <Button onClick={() => setShowInviteDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          {t('employee.inviteMember')}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            {t('employee.teamMembers')}
          </CardTitle>
          <CardDescription>
            {t('employee.teamMembersDesc', { count: members.length })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-8 text-center text-muted-foreground">{t('common.loading')}</div>
          ) : (
            <div className="space-y-4">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{member.name || member.email}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {member.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {getRoleBadge(member.role)}
                    {member.role !== 'owner' && (
                      <DropdownMenu>
                          <DropdownMenuTrigger>
                            <div className="btn btn-ghost btn-icon cursor-pointer">
                              <MoreHorizontal className="h-4 w-4" />
                            </div>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleChangeRole(member.id, member.role === 'admin' ? 'normal' : 'admin')}>
                              <Shield className="mr-2 h-4 w-4" />
                              {member.role === 'admin' 
                                ? t('employee.demoteToNormal') 
                                : t('employee.promoteToAdmin')}
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-destructive"
                              onClick={() => handleRemoveMember(member.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              {t('employee.removeMember')}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <CustomDialog
        show={showInviteDialog}
        onClose={() => setShowInviteDialog(false)}
        title={t('employee.inviteMember')}
        titleClassName="text-left"
        bodyClassName="p-0"
      >
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">{t('employee.email')}</label>
            <Input
              placeholder="member@company.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">{t('employee.role')}</label>
            <select
              className="w-full rounded-md border border-input bg-background px-3 py-2"
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as 'admin' | 'normal')}
            >
              <option value="normal">{t('employee.roleNormal')}</option>
              <option value="admin">{t('employee.roleAdmin')}</option>
            </select>
          </div>
          <Button onClick={handleInvite} className="w-full">
            {t('employee.sendInvite')}
          </Button>
        </div>
      </CustomDialog>
    </div>
  )
}
