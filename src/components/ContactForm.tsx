'use client'
import { useEffect, useState } from 'react'

import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

function ContactForm({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).contactForm
  const [isMounted, setIsMounted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleSubmit = () => {
    fetch('/api/handlecontactform', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        message,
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
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t.name}
        aria-label={t.name}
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
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={t.message}
        aria-label={t.message}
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

export default ContactForm
