import { useState } from 'react'

export interface AdvisorFormData {
  id?: string
  name: string
  email: string
  phone: string
  address: string
  avatar: string
  income: number
}

interface UseAdvisorModalReturn {
  isOpen: boolean
  mode: 'create' | 'edit'
  formData: AdvisorFormData
  openCreate: () => void
  openEdit: (advisor: AdvisorFormData) => void
  close: () => void
  updateField: (field: keyof AdvisorFormData, value: any) => void
  resetForm: () => void
}

const initialFormData: AdvisorFormData = {
  name: '',
  email: '',
  phone: '',
  address: '',
  avatar: '',
  income: 0
}

export function useAdvisorModal(): UseAdvisorModalReturn {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<'create' | 'edit'>('create')
  const [formData, setFormData] = useState<AdvisorFormData>(initialFormData)

  const openCreate = () => {
    setMode('create')
    setFormData(initialFormData)
    setIsOpen(true)
  }

  const openEdit = (advisor: AdvisorFormData) => {
    setMode('edit')
    setFormData(advisor)
    setIsOpen(true)
  }

  const close = () => {
    setIsOpen(false)
    resetForm()
  }

  const updateField = (field: keyof AdvisorFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const resetForm = () => {
    setFormData(initialFormData)
  }

  return {
    isOpen,
    mode,
    formData,
    openCreate,
    openEdit,
    close,
    updateField,
    resetForm
  }
}
