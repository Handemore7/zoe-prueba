"use client"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react";

export default function () {
    const params = useParams()
    const [userData, setUserData] = useState(null)
    console.log(params);

    useEffect(() => {
        fetch(`http://localhost:3001/advisor/${params.id}`)
            .then((res) => res.json())
            .then((data) => {
                setUserData(data);
            }).catch((error) => {
                console.log(error);
            })
    }, [])

    const handleEditUser = () => {
        //todo
    }

    return <div>
        <p>{JSON.stringify(userData)}</p>
        <button onClick={() => handleEditUser()}>
            editar
        </button>
    </div>
}