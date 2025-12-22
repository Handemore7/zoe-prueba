'use client'
import { AdvisorFormData } from '@/hooks/useAdvisorModal'
import Image from 'next/image'
import { useRef, useState, useEffect } from 'react'
import userProfileIcon from '@/public/assets/user-profile.png'
import uploadIcon from '@/public/assets/utils-upload.svg'
import './modal.css'

interface AdvisorModalProps {
  isOpen: boolean
  mode: 'create' | 'edit'
  formData: AdvisorFormData
  onClose: () => void
  onSubmit: (data: AdvisorFormData) => void
  updateField: (field: keyof AdvisorFormData, value: any) => void
  isLoading?: boolean
  showSuccess?: boolean
}

export function AdvisorModal({
  isOpen,
  mode,
  formData,
  onClose,
  onSubmit,
  updateField,
  isLoading = false,
  showSuccess = false
}: AdvisorModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, isLoading, onClose])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        updateField('avatar', reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveAvatar = () => {
    if (!showRemoveConfirm) {
      setShowRemoveConfirm(true)
      return
    }
    updateField('avatar', '')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    setShowRemoveConfirm(false)
  }

  const title = mode === 'create' ? 'Create New Advisor' : 'Edit Advisor Information'

  if (showSuccess) {
    return (
      <div className="modal">
        <div className="modal__overlay"></div>
        <div className="modal__content modal__content--success">
          <div className="modal__success">
            <div className="modal__success-icon">✓</div>
            <h2 className="modal__success-title">
              User {mode === 'create' ? 'created' : 'edited'} successfully!
            </h2>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="modal">
      <div className="modal__overlay" onClick={!isLoading ? onClose : undefined}></div>
      <div className="modal__content">
        {isLoading && (
          <div className="modal__loading-overlay">
            <div className="modal__spinner"></div>
          </div>
        )}
        <div className="modal__header">
          <h2 className="modal__title">{title}</h2>
          <button className='modal__btn-close' onClick={onClose}>X</button>
        </div>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="modal__avatar-section">
            <div className="modal__avatar">
              <Image
                src={formData.avatar || userProfileIcon}
                alt="Avatar"
                width={100}
                height={100}
              />
            </div>
            <div className="modal__avatar-actions">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <button type="button" className="modal__btn-upload" onClick={handleUploadClick} disabled={isLoading}>
                <Image src={uploadIcon} alt="Upload icon" width={16} height={16} />
                Upload Picture
              </button>
              <button 
                type="button" 
                className={`modal__btn-remove ${showRemoveConfirm ? 'modal__btn-remove--confirm' : ''}`}
                onClick={handleRemoveAvatar} 
                onBlur={() => setShowRemoveConfirm(false)}
                disabled={isLoading}
              >
                {showRemoveConfirm ? 'Confirm?' : 'Remove'}
              </button>
            </div>
          </div>

          <div className="modal__row">
            <div className="modal__field">
              <label className="modal__label">First Name</label>
              <input
                type="text"
                value={formData.name.split(' ')[0] || ''}
                onChange={(e) => {
                  const lastName = formData.name.split(' ').slice(1).join(' ')
                  updateField('name', `${e.target.value} ${lastName}`.trim())
                }}
                className="modal__input"
                required
                disabled={isLoading}
              />
            </div>

            <div className="modal__field">
              <label className="modal__label">Last Name</label>
              <input
                type="text"
                value={formData.name.split(' ').slice(1).join(' ') || ''}
                onChange={(e) => {
                  const firstName = formData.name.split(' ')[0]
                  updateField('name', `${firstName} ${e.target.value}`.trim())
                }}
                className="modal__input"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="modal__row">
            <div className="modal__field">
              <label className="modal__label">ID Number</label>
              <input
                type="text"
                value={formData.id || ''}
                onChange={(e) => updateField('id', e.target.value)}
                className="modal__input"
                disabled={mode === 'edit' || isLoading}
              />
            </div>

            <div className="modal__field">
              <label className="modal__label">Income</label>
              <input
                type="number"
                value={formData.income}
                onChange={(e) => updateField('income', Number(e.target.value))}
                className="modal__input"
                required
                disabled={isLoading}
                placeholder="$"
              />
            </div>
          </div>

          <div className="modal__row">
            <div className="modal__field">
              <label className="modal__label">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="modal__input"
                required
                disabled={isLoading}
              />
            </div>

            <div className="modal__field">
              <label className="modal__label">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="modal__input"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="modal__field modal__field--full">
            <label className="modal__label">Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => updateField('address', e.target.value)}
              className="modal__input"
              required
              disabled={isLoading}
            />
          </div>

          <div className="modal__footer">
            <button
              type="button"
              onClick={onClose}
              className="modal__btn modal__btn--secondary"
              disabled={isLoading}
            >
              Go Back
            </button>
            <button
              type="submit"
              className="modal__btn modal__btn--primary"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
