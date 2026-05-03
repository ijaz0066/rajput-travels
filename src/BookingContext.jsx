import { createContext, useContext, useState } from 'react'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [booking, setBooking] = useState({
    from: 'Toronto, ON',
    to: 'Montréal, QC',
    date: 'Sat, 09 May',
    passengers: '1 adult',
    departure: null,
    seat: null,
    passenger: null,
  })

  const update = (patch) => setBooking(prev => ({ ...prev, ...patch }))

  return (
    <BookingContext.Provider value={{ booking, update }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  return useContext(BookingContext)
}
