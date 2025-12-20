"use client"
import Link from "next/link"
import { useParams, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"

const ITEMS_PER_PAGE = 3; // number of advisors per page

export default function List() {
    const params = useSearchParams()
    const [actualPage, setActualPage] = useState(1)
    const [inputIncome, setInput] = useState(Number(params.get('income')))

    const [state, setState] = useState({
        status: 'loading',
        data: null,
        error: null
    })

    useEffect(() => {
        fetch('http://localhost:3001/advisor')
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

    const filteredData = useMemo(() => {
        if (state.data === null) return []
        return [...state.data].filter((user) => user.income >= (inputIncome - 10000) && user.income <= (inputIncome + 10000));
    }, [state.data, inputIncome])

    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
    const startIndex = (actualPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    const handleNextPage = () => {
        setActualPage(prev => Math.min(prev + 1, totalPages));
    }

    const handlePrevPage = () => {
        setActualPage(prev => Math.max(prev - 1, 1));
    }

    const handleCreateAdvisor = () => {
        fetch('http://localhost:3001/advisor', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                "name": "John Doe 333",
                "avatar": "https://via.placeholder.com/150",
                "email": "john.doe@zoefin.com",
                "phone": "123-456-7890",
                "address": "123 Main St, San Francisco, CA 94101",
                "income": 12000
            })
        }).then((res) => res.json())
            .then((data) => {
                setState((prevState) => {
                    return {
                        status: prevState.status,
                        data: [...prevState.data, data],
                        error: prevState.error
                    }
                })
            }).catch((error) => {
                console.log(error);

            })
    }

    if (inputIncome.toString().length != 5) {
        return <div>
            <p>El ingreso debe ser un numero de 5 digitos</p>
            <Link href="/">Volver a la busqueda</Link>
        </div>
    }

    return (
        <div>
            {
                state.status === 'loading' &&
                <p>loading</p>
            }
            {
                state.status === 'success' &&
                <div>
                    {
                        paginatedData.map((user) => (
                            <div key={user.id}>
                                <Link href={`/list/${user.id}`}>
                                    <div>
                                        <p>{user.name}</p>
                                        <p>{user.income}</p>
                                    </div>
                                </Link>
                            </div>
                        ))
                    }
                    <button onClick={handlePrevPage} disabled={actualPage === 1}>-</button>
                    <p>pagina actual:{actualPage}</p>
                    <button onClick={handleNextPage} disabled={actualPage === totalPages}>+</button>
                    <p>paginas totales:{totalPages}</p>
                    <p>usuarios:{filteredData.length}</p>
                </div>
            }
            <div>
                <p>Create a new advisor</p>
                <button onClick={handleCreateAdvisor}>
                    Create
                </button>
            </div>
        </div>
    )
}