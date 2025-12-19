"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [inputSearch, setInputSearch] = useState('')
  const [inputError, setInputError] = useState(false)
  const router = useRouter()

  const sendInput = () => {
    setInputError(false)
    if (inputSearch.length === 5) {
      //Logica de search
      router.push(`/list?income=${inputSearch}`)
    } else {
      setInputError(true)
    }

  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>Page initial</p>
        <div>
          <input type="text" value={inputSearch} onChange={(e) => setInputSearch(e.target.value)} /> {/* 5 diigitos */}
          <button
            onClick={sendInput}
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
