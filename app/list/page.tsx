"use client"
import Link from "next/link"
import { useParams, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"

export default function List() {
    const params = useSearchParams()
    const [paginationItems, setPaginationItems] = useState(2)
    const [actualPage, setActualPage] = useState(1)
    const [input, setInput] = useState(Number(params.get('income')))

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
        let newData = [...state.data];
        const result = newData.filter((user) => user.income >= (input - 10000) && user.income <= (input + 10000))
        return result
    }, [state.data, input])

    return <div>
        {
            state.status === 'loading' &&
            <p>loading</p>
        }
        {
            state.status === 'success' &&
            <div>
                {
                    filteredData.slice((actualPage * 2) - paginationItems, actualPage * 2).map((user) => (
                        <div key={user.id}>
                            <Link href={`/list/${user.id}`}>
                                <p>{user.name}</p>
                            </Link>
                        </div>
                    ))
                }
                <button onClick={() => setActualPage(actualPage - 1)}>-</button>
                <p>pagina actual:{actualPage}</p>
                <button onClick={() => setActualPage(actualPage + 1)}>+</button>
                <p>paginas totales:{Math.ceil(filteredData.length / paginationItems)}</p>
                <p>usuarios:{filteredData.length}</p>
            </div>
        }
        <div>
            <p>Create a new advisor</p>
            <button>
                Create
            </button>
        </div>
    </div>
}