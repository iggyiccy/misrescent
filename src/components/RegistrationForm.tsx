'use client'
import { useEffect, useState } from 'react'

import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

interface Props {
  eventName: string
  lang: Locale
}

function RegistrationForm({ eventName, lang }: Props) {
  const t = getDictionary(lang).registrationForm
  const [isMounted, setIsMounted] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [organisation, setOrganisation] = useState('')

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleSubmit = () => {
    fetch('/api/handleregistration', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        eventName,
        firstName,
        lastName,
        email,
        phone,
        organisation,
      }),
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.error('Error:', error))

    alert(t.success)
  }

  if (!isMounted) {
    return null
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col justify-center space-y-4"
    >
      <input
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder={t.firstName}
        aria-label={t.firstName}
        required
        className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
      />
      <input
        type="text"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        placeholder={t.lastName}
        aria-label={t.lastName}
        required
        className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t.email}
        aria-label={t.email}
        required
        className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
      />
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder={t.phone}
        aria-label={t.phone}
        required
        className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
      />
      <input
        type="text"
        value={organisation}
        onChange={(e) => setOrganisation(e.target.value)}
        placeholder={t.organisation}
        aria-label={t.organisation}
        required
        className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
      />

      <button
        type="submit"
        className="rounded-md bg-black px-4 py-2 text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
      >
        {t.submit}
      </button>
    </form>
  )
}

export default RegistrationForm
