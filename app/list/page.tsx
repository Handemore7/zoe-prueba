"use client"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { useAdvisorModal } from "@/hooks/useAdvisorModal"
import { AdvisorModal } from "@/components/Modal edit-create/AdvisorModal"
import Image from "next/image"
import addIcon from '@/public/assets/utils-add.svg'
import chevronIcon from '@/public/assets/utils-chevron-right.svg'
import sortDefault from '@/public/assets/utils-sort.svg'
import sortDown from '@/public/assets/utils-sortDown.svg'
import editIcon from '@/public/assets/utils-edit.svg'
import deleteIcon from '@/public/assets/utils-delete.svg'
import '@/app/list/list.css'

export default function List() {
    const params = useSearchParams()
    const router = useRouter()
    const [actualPage, setActualPage] = useState(Number(params.get('page')) || 1)
    const [inputIncome, setInput] = useState(Number(params.get('income')) || 0)
    const [isLoading, setIsLoading] = useState(false)
    const [showSuccess, setShowSuccess] = useState(false)
    const [showDeleteSuccess, setShowDeleteSuccess] = useState(false)
    const [itemsPerPage, setItemsPerPage] = useState(Number(params.get('perPage')) || 3)
    const [sortConfig, setSortConfig] = useState({
        key: params.get('sortKey') || null,
        direction: params.get('sortDir') || null
    })
    const [searchQuery, setSearchQuery] = useState(params.get('search') || '')
    const [deleteConfirmId, setDeleteConfirmId] = useState(null)
    const modal = useAdvisorModal()

    const [state, setState] = useState({
        status: 'loading',
        data: null,
        error: null
    })

    useEffect(() => {
        fetch('http://localhost:3001/advisor') //hardcoded URL for local testing
            .then((res) => res.json())
            .then((data) => {
                setState({
                    status: 'success',
                    data: data,
                    error: null
                })
            }).catch((error) => {
                setState({
                    status: 'error',
                    data: null,
                    error: error
                })
            })
    }, [])

    useEffect(() => {
        const urlParams = new URLSearchParams()
        if (inputIncome) urlParams.set('income', inputIncome.toString())
        if (searchQuery) urlParams.set('search', searchQuery)
        if (actualPage > 1) urlParams.set('page', actualPage.toString())
        if (itemsPerPage !== 3) urlParams.set('perPage', itemsPerPage.toString())
        if (sortConfig.key) {
            urlParams.set('sortKey', sortConfig.key)
            urlParams.set('sortDir', sortConfig.direction)
        }

        router.replace(`/list?${urlParams.toString()}`, { scroll: false })
    }, [inputIncome, searchQuery, actualPage, itemsPerPage, sortConfig, router])

    const filteredData = useMemo(() => {
        if (state.data === null) return []
        let filtered = [...state.data];

        if (inputIncome) {
            filtered = filtered.filter((user) => user.income >= (inputIncome - 10000) && user.income <= (inputIncome + 10000));
        }

        if (searchQuery) {
            filtered = filtered.filter((user) =>
                user.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (sortConfig.key) {
            filtered.sort((a, b) => {
                if (sortConfig.key === 'name') {
                    const aValue = a.name.toLowerCase();
                    const bValue = b.name.toLowerCase();
                    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
                    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
                    return 0;
                } else {
                    const aIncome = a.income ?? null;
                    const bIncome = b.income ?? null;
                    
                    if ((aIncome === null || aIncome === 0) && (bIncome === null || bIncome === 0)) return 0;
                    if (aIncome === null || aIncome === 0) return 1;
                    if (bIncome === null || bIncome === 0) return -1;
                    
                    if (aIncome < bIncome) return sortConfig.direction === 'asc' ? -1 : 1;
                    if (aIncome > bIncome) return sortConfig.direction === 'asc' ? 1 : -1;
                    return 0;
                }
            });
        }

        return filtered;
    }, [state.data, inputIncome, searchQuery, sortConfig])

    /* Pagination logic */
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (actualPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    const handleNextPage = () => {
        setActualPage(prev => Math.min(prev + 1, totalPages));
    }

    const handlePrevPage = () => {
        setActualPage(prev => Math.max(prev - 1, 1));
    }

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setActualPage(1);
    }

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        setActualPage(1);
    }

    const handleIncomeChange = (e) => {
        const value = e.target.value;
        setInput(value ? Number(value) : 0);
        setActualPage(1);
    }

    const handleSort = (key) => {
        setSortConfig(prev => {
            if (prev.key !== key) return { key, direction: 'asc' };
            if (prev.direction === 'asc') return { key, direction: 'desc' };
            return { key: null, direction: null };
        });
    }

    const getPageNumbers = () => {
        const pages = [];

        if (totalPages <= 6) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (actualPage <= 3) {
                pages.push(1, 2, 3, 4, '...', totalPages);
            } else if (actualPage >= totalPages - 2) {
                pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(1, '...', actualPage - 1, actualPage, actualPage + 1, '...', totalPages);
            }
        }

        return pages;
    }

    const handleEditAdvisor = (advisor, e) => {
        e.preventDefault()
        e.stopPropagation()
        modal.openEdit(advisor)
    }

    const handleDeleteClick = (advisorId, e) => {
        e.preventDefault()
        e.stopPropagation()
        setDeleteConfirmId(advisorId)
    }

    const handleDeleteConfirm = async (advisorId, e) => {
        e.preventDefault()
        e.stopPropagation()
        try {
            const response = await fetch(`http://localhost:3001/advisor/${advisorId}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                setState((prevState) => ({
                    ...prevState,
                    data: prevState.data.filter(item => item.id !== advisorId)
                }))
                setDeleteConfirmId(null)
                setShowDeleteSuccess(true)
                setTimeout(() => setShowDeleteSuccess(false), 2000)
            }
        } catch (error) {
            console.error('Error al eliminar advisor:', error)
        }
    }

    useEffect(() => {
        const handleClickOutside = () => setDeleteConfirmId(null)
        if (deleteConfirmId) {
            document.addEventListener('click', handleClickOutside)
            return () => document.removeEventListener('click', handleClickOutside)
        }
    }, [deleteConfirmId])

    const handleSubmitModal = async (formData) => {
        setIsLoading(true)
        try {
            const method = modal.mode === 'create' ? 'POST' : 'PUT'
            const url = modal.mode === 'create'
                ? 'http://localhost:3001/advisor'
                : `http://localhost:3001/advisor/${formData.id}`

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                const data = await response.json()

                if (modal.mode === 'create') {
                    setState((prevState) => ({
                        ...prevState,
                        data: [...prevState.data, data]
                    }))
                } else {
                    setState((prevState) => ({
                        ...prevState,
                        data: prevState.data.map(item => item.id === data.id ? data : item)
                    }))
                }

                setIsLoading(false)
                setShowSuccess(true)

                setTimeout(() => {
                    setShowSuccess(false)
                    modal.close()
                }, 2000)
            }
        } catch (error) {
            console.error('Error al guardar advisor:', error)
            setIsLoading(false)
        }
    }

    return (
        <div className="list">
            <div className="list__inner">
                <div className="list__header">
                    <h1>Advisors ({filteredData.length})</h1>
                    <button className="button" onClick={() => modal.openCreate()}>
                        <Image src={addIcon} alt="Add Icon" />
                        Add New Advisor
                    </button>
                </div>

                {state.status === 'loading' && (
                    <div className="list__loading">
                        <div className="list__spinner"></div>
                        <p>Loading.</p>
                    </div>
                )}

                {state.status === 'success' && (
                    <div className="list__card">
                        <div className="list__card-header">
                            <strong className="list__card-header-title">Advisors Found</strong>
                            <div className="list__filters">
                                <div>
                                    <label className="input__text-label">Search by income:</label>
                                    <input
                                        className="input__text"
                                        type="number"
                                        value={inputIncome || ''}
                                        onChange={handleIncomeChange}
                                        placeholder="Income..."
                                    />
                                </div>
                                <div>
                                    <label className="input__text-label">Search by name:</label>
                                    <input
                                        className="input__text"
                                        type="text"
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                        placeholder="Search..."
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="list__table-wrap">
                            {
                                filteredData.length === 0 ? (
                                    <p className="list__error">No available Advisors based on the provided information. Please try a different income value.</p>
                                ) :
                                    <>
                                        <table className="list__table">
                                            <thead>
                                                <tr className="list__table-header">
                                                    <th className="list__table-header-cell list__table-header-cell--name" onClick={() => handleSort('name')}>
                                                        <div>
                                                            Advisor Name
                                                            {
                                                                sortConfig.key === 'name' ? (
                                                                    sortConfig.direction === 'asc' ? (
                                                                        <Image src={sortDown} alt="name chevron sort up icon" className="list__table-sort-icon list__table-sort-icon--desc" />
                                                                    ) : (
                                                                        <Image src={sortDown} alt="name chevron sort down icon" className="list__table-sort-icon list__table-sort-icon--asc" />
                                                                    )
                                                                ) : (
                                                                    <Image src={sortDefault} alt="name chevron sort icon" className="list__table-sort-icon" />
                                                                )
                                                            }
                                                        </div>
                                                    </th>
                                                    <th className="list__table-header-cell list__table-header-cell--income" onClick={() => handleSort('income')}>
                                                        <div>
                                                            Income
                                                            {
                                                                sortConfig.key === 'income' ? (
                                                                    sortConfig.direction === 'asc' ? (
                                                                        <Image src={sortDown} alt="income chevron sort up icon" className="list__table-sort-icon list__table-sort-icon--desc" />
                                                                    ) : (
                                                                        <Image src={sortDown} alt="income chevron sort down icon" className="list__table-sort-icon list__table-sort-icon--asc" />
                                                                    )
                                                                ) : (
                                                                    <Image src={sortDefault} alt="income chevron sort icon" className="list__table-sort-icon" />
                                                                )
                                                            }
                                                        </div>
                                                    </th>
                                                    <th className="list__table-header-cell list__table-header-cell--options" onClick={() => handleSort('income')}>
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {paginatedData.map((user, index) => (
                                                    <tr key={`${user.id}-${index}`} className="list__table-row">
                                                        <td className="list__table-cell--name">
                                                            <Link href={`/list/${user.id}`} className="list__table-link">
                                                                {user.name}
                                                            </Link>
                                                        </td>
                                                        <td className="list__table-cell--income">
                                                            {user.income ? Number(user.income).toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : 'Not available'}
                                                        </td>
                                                        <td className="list__table-cell--actions">
                                                            <div className="list__row-actions">
                                                                <Link href={`/list/${user.id}`} className="list__details-btn">
                                                                    See Advisor Details
                                                                </Link>
                                                                <button
                                                                    onClick={(e) => handleEditAdvisor(user, e)}
                                                                    className="list__icon-btn list__icon-btn--edit"
                                                                    title="Edit"
                                                                >
                                                                    <Image src={editIcon} alt="Edit" width={16} height={16} />
                                                                </button>
                                                                <button
                                                                    onClick={(e) => deleteConfirmId === user.id ? handleDeleteConfirm(user.id, e) : handleDeleteClick(user.id, e)}
                                                                    className={`list__icon-btn list__icon-btn--delete ${deleteConfirmId === user.id ? 'list__icon-btn--delete-confirm' : ''}`}
                                                                    title={deleteConfirmId === user.id ? "Confirm Delete" : "Delete"}
                                                                >
                                                                    <Image src={deleteIcon} alt="Delete" width={16} height={16} />
                                                                    {deleteConfirmId === user.id && <span>Confirm?</span>}
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        <div className="list__footer">
                                            <div className="list__pagination">
                                                <button className="list__page-btn list__page-btn--prev" onClick={handlePrevPage} disabled={actualPage === 1}>
                                                    <Image src={chevronIcon} alt="chevron nav for previous page" />
                                                </button>
                                                {getPageNumbers().map((page, index) => (
                                                    page === '...' ? (
                                                        <span key={`ellipsis-${index}`} className="list__ellipsis">...</span>
                                                    ) : (
                                                        <button
                                                            key={page}
                                                            className={`list__page-btn ${actualPage === page ? 'list__page-btn--active' : ''}`}
                                                            onClick={() => setActualPage(page)}
                                                        >
                                                            {page}
                                                        </button>
                                                    )
                                                ))}
                                                <button className="list__page-btn list__page-btn--next" onClick={handleNextPage} disabled={actualPage === totalPages}>
                                                    <Image src={chevronIcon} alt="chevron nav for previous page" />
                                                </button>
                                            </div>
                                            <div className="list__quantity">{paginatedData.length} of {filteredData.length} Advisors</div>
                                            <div className="list__itemsPerPage">
                                                <p>Advisors per page:</p>
                                                <select
                                                    className="list__itemsPerPage-select"
                                                    value={itemsPerPage}
                                                    onChange={handleItemsPerPageChange}
                                                >
                                                    <option value={3}>3</option>
                                                    <option value={5}>5</option>
                                                    <option value={10}>10</option>
                                                </select>
                                            </div>
                                        </div>
                                    </>
                            }
                        </div>
                    </div>
                )}

                <AdvisorModal
                    isOpen={modal.isOpen}
                    mode={modal.mode}
                    formData={modal.formData}
                    onClose={modal.close}
                    onSubmit={handleSubmitModal}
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
        </div>
    )
}