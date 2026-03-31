import { useEffect, useState } from 'react'
import styles from './ScrollTopButton.module.css'

export default function ScrollTopButton() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 200)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // ✅ smooth only for button
    })
  }

  return (
    <button
      className={`${styles.button} ${show ? styles.show : ''}`}
      onClick={scrollTop}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  )
}