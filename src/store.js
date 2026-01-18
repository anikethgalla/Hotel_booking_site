import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // Import middleware

export const useStore = create(
  persist(
    (set) => ({
      // AUTH STATE
      user: null,
      login: (email, name) => set({ 
        user: { 
          email, 
          name: name || email.split('@')[0] 
        } 
      }),
      logout: () => set({ user: null }),

      // BOOKING STATE
      bookings: [],
      addBooking: (hotel, dates) => set((state) => ({
        bookings: [...state.bookings, { ...hotel, dates, bookedAt: new Date().toDateString() }]
      })),
      cancelBooking: (hotelId) => set((state) => ({
        bookings: state.bookings.filter(b => b.id !== hotelId)
      }))
    }),
    {
      name: 'hotel-storage', // unique name for localStorage key
    }
  )
);