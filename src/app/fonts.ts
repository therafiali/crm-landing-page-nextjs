// app/fonts.ts
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'

// Google font
export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// Local Gilroy font
export const gilroy = localFont({
  src: [
    {
      path: '../public/fonts/Gilroy-Regular.woff2', // adjust path if needed
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Gilroy-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    // Optional: add more weights (e.g., Medium, Light, SemiBold)
  ],
  display: 'swap',
  variable: '--font-gilroy',
})
