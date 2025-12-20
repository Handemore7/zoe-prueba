"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const [inputSearch, setInputSearch] = useState('')
  const [inputError, setInputError] = useState(false)
  const router = useRouter()

  const formatNumber = (value: string) => {
    // Remove any non-digit characters
    const digitsOnly = value.replace(/\D/g, '')

    // Format with thousands separator
    if (digitsOnly.length > 0) {
      return new Intl.NumberFormat('es-ES', {
        useGrouping: true
      }).format(parseInt(digitsOnly))
    }
    return ''
  }

  const validateInput = (event) => {
    const value = event.target.value
    const digitsOnly = value.replace(/\D/g, '')

    setInputSearch(digitsOnly)

    if (digitsOnly.length === 5) {
      setInputError(false)
    } else {
      setInputError(true)
    }
  }

  return (
    <div>
      <main>
        <p>Page initial</p>
        <div>
          <input type="text" value={formatNumber(inputSearch)} onChange={(e) => validateInput(e)} /> {/* 5 diigitos */}
          <button
            onClick={() => {
              if (inputSearch.length === 5) {
                router.push(`/list?income=${inputSearch}`)
              }
            }}
          >search</button>
        </div>
        <div>
          {
            inputError && <p>
              Debe contener 5 caracteres
            </p>
          }
        </div>
      </main>
    </div>
  );
}
