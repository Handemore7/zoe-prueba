"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import zoeLogo from '@/public/assets/zoe-logo.png'
import portrait from '@/public/assets/user-portrait.svg'
import searchIcon from '@/public/assets/utils-glass.svg'
import './homePage.css'

export default function HomePage() {
  const [inputSearch, setInputSearch] = useState('')
  const [inputError, setInputError] = useState(false)
  const router = useRouter()

  const formatNumber = (value: string) => {
    // Remove any non-digit characters
    const digitsOnly = value.replace(/\D/g, '')

    // Format with thousands separator for improved readability
    if (digitsOnly.length > 0) {
      return new Intl.NumberFormat('es-ES', {
        useGrouping: true
      }).format(parseInt(digitsOnly))
    }
    return ''
  }

  const validateInput = (event) => {
    // Validate input to ensure it's a 5-digit number
    const value = event.target.value
    const digitsOnly = value.replace(/\D/g, '')
    setInputSearch(digitsOnly)

    if (digitsOnly.length === 5) {
      setInputError(false)
    } else {
      setInputError(true)
    }
  }

  const handleSearch = () => {
    if (inputSearch.length === 5) {
      router.push(`/list?income=${inputSearch}`)
    } else {
      setInputError(true)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <main className="page">
      <div className="homepage">
        <Image src={zoeLogo} alt="Zoe logo" className="homepage__logo" />
        <Image src={portrait} alt="portrait icon" className="homepage__portraitIcon" />
        <div>
          <p className="homepage__title">Find Your Company Advisors!</p>
          <p className="homepage__subtitle">Search by income to find your advisors.</p>
        </div>
        <div className="homepage__input">
          <label className="input__text-label">Current income</label>
          <input
            className="input__text"
            type="text"
            value={formatNumber(inputSearch)}
            onChange={(e) => validateInput(e)}
            onKeyPress={handleKeyPress}
          />
          <div>
            {
              inputError && <p className="error">
                The income must be a 5-digit number
              </p>
            }
          </div>
        </div>
        <button
          className="button"
          onClick={handleSearch}
        >
          Search Now
          <Image src={searchIcon} alt="Search Icon" />
        </button>
      </div>
    </main>
  );
}
