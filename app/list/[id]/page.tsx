"use client"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useAdvisorModal } from "@/hooks/useAdvisorModal"
import { AdvisorModal } from "@/components/Modal edit-create/AdvisorModal"
import Image from "next/image"
import userProfileIcon from '@/public/assets/user-profile.png'
import locationIcon from "@/public/assets/utils-location.svg"
import portfolioIcon from "@/public/assets/utils-portfolio.svg"
import trashIcon from "@/public/assets/utils-delete.svg"
import editIcon from "@/public/assets/utils-edit.svg"
import '@/app/list/[id]/card.css'

export default function AdvisorDetail() {
    const params = useParams();
    const router = useRouter();
    const [userData, setUserData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const modal = useAdvisorModal();

    useEffect(() => {
        fetch(`http://localhost:3001/advisor/${params.id}`) //hardcoded URL for local testing
            .then((res) => res.json())
            .then((data) => {
                setUserData(data)
            }).catch((error) => {
                console.log(error)
            })
    }, [params.id])

    const handleEditUser = () => {
        if (userData) {
            modal.openEdit(userData)
        }
    }

    const handleDeleteUser = async () => {
        if (!showDeleteConfirm) {
            setShowDeleteConfirm(true)
            return
        }
        try {
            const response = await fetch(`http://localhost:3001/advisor/${userData.id}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                setShowDeleteSuccess(true)

                setTimeout(() => {
                    router.push('/list')
                }, 2000)
            }
        } catch (error) {
            console.error('Error al eliminar advisor:', error)
        }
    }

    useEffect(() => {
        const handleClickOutside = () => setShowDeleteConfirm(false)
        if (showDeleteConfirm) {
            document.addEventListener('click', handleClickOutside)
            return () => document.removeEventListener('click', handleClickOutside)
        }
    }, [showDeleteConfirm])

    const handleSubmitEdit = async (formData) => {
        setIsLoading(true)
        try {
            const response = await fetch(`http://localhost:3001/advisor/${formData.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                const updatedData = await response.json()
                setUserData(updatedData)
                setIsLoading(false)
                setShowSuccess(true)

                setTimeout(() => {
                    setShowSuccess(false)
                    modal.close()
                }, 2000)
            }
        } catch (error) {
            console.error('Error al actualizar advisor:', error)
            setIsLoading(false)
        }
    }

    if (!userData) {
        return <div className="p-8">Cargando...</div>
    }

    return (
        <div className="card">
            <div className="card__container">
                <div className="card__header">
                    <div className="card__profile">
                        <div className="card__avatar">
                            <Image
                                src={userData.avatar || userProfileIcon}
                                alt={userData.name}
                                width={120}
                                height={120}
                            />
                        </div>
                        <div className="card__title">
                            <h1 className="card__name">{userData.name || 'N/A'}</h1>
                            <div className="card__meta">
                                <span className="card__location">
                                    <Image src={locationIcon} alt="Location icon" width={16} height={16} />
                                    {userData.address || 'N/A'}
                                </span>
                                {
                                    userData.company && (
                                        <span className="card__portfolio">
                                            <Image src={portfolioIcon} alt="Portfolio icon" width={16} height={16} />
                                            {userData.company}
                                        </span>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                    <div className="card__actions">
                        <button
                            onClick={handleDeleteUser}
                            className={`button button--delete ${showDeleteConfirm ? 'button--delete-confirm' : ''}`}
                        >
                            <Image src={trashIcon} alt="Trash icon" width={16} height={16} />
                            {showDeleteConfirm ? 'Confirm?' : 'Delete'}
                        </button>
                        <button onClick={handleEditUser} className="button button--edit">
                            <Image src={editIcon} alt="Edit icon" width={16} height={16} />
                            Edit Advisor
                        </button>
                    </div>
                </div>

                <div className="card__body">
                    <div className="card__row">
                        <span className="card__label">ID Number</span>
                        <span className="card__value">{userData.id || 'N/A'}</span>
                    </div>
                    <div className="card__row">
                        <span className="card__label">Income</span>
                        <span className="card__value">{userData.income ? `$${userData.income.toLocaleString('en-US')}` : 'Not available'}</span>
                    </div>
                    <div className="card__row">
                        <span className="card__label">Email</span>
                        <span className="card__value">{userData.email || 'N/A'}</span>
                    </div>
                    <div className="card__row">
                        <span className="card__label">Phone</span>
                        <span className="card__value">{userData.phone || 'N/A'}</span>
                    </div>
                </div>
            </div>

            <AdvisorModal
                isOpen={modal.isOpen}
                mode={modal.mode}
                formData={modal.formData}
                onClose={modal.close}
                onSubmit={handleSubmitEdit}
                updateField={modal.updateField}
                isLoading={isLoading}
                showSuccess={showSuccess}
            />

            {showDeleteSuccess && (
                <div className="modal">
                    <div className="modal__overlay"></div>
                    <div className="modal__content modal__content--success">
                        <div className="modal__success">
                            <div className="modal__success-icon">✓</div>
                            <h2 className="modal__success-title">User deleted successfully!</h2>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}