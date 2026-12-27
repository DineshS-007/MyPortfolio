import { useEffect, useState } from 'react'
import loaderLogo from '../assets/loader-logo.png'

const MIN_DURATION_MS = 1200
const MAX_WAIT_MS = 2600
const EXIT_DURATION_MS = 550

export function Preloader() {
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minDuration = prefersReducedMotion ? 300 : MIN_DURATION_MS

    let pageLoaded = document.readyState === 'complete'
    const handleWindowLoad = () => {
      pageLoaded = true
    }
    if (!pageLoaded) {
      window.addEventListener('load', handleWindowLoad, { once: true })
    }

    const startTime = performance.now()
    let rafId = 0
    let exitTimer = 0
    let unmountTimer = 0
    let finished = false

    const tick = (now: number) => {
      const elapsed = now - startTime
      const timeRatio = Math.min(elapsed / minDuration, 1)
      const eased = 1 - Math.pow(1 - timeRatio, 3)

      const readyToFinish = (timeRatio >= 1 && pageLoaded) || elapsed >= MAX_WAIT_MS
      const nextProgress = readyToFinish ? 100 : Math.min(Math.round(eased * 94), 94)

      setProgress(nextProgress)

      if (readyToFinish && !finished) {
        finished = true
        exitTimer = window.setTimeout(() => {
          setIsExiting(true)
          document.body.style.overflow = previousOverflow
          unmountTimer = window.setTimeout(() => {
            setIsDone(true)
          }, EXIT_DURATION_MS)
        }, 160)
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(unmountTimer)
      window.removeEventListener('load', handleWindowLoad)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  if (isDone) return null

  return (
    <div
      className={`preloader${isExiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader_inner">
        <div className="preloader_stage">
          <div className="preloader_ring-dashed" aria-hidden="true" />
          <div className="preloader_ring-spin" aria-hidden="true" />
          <div className="preloader_badge">
            <img
              src={loaderLogo}
              alt="Dinesh S logo"
              className="preloader_img"
              loading="eager"
            />
          </div>
        </div>

        {/* <div className="preloader_meta">
          <span className="preloader_label">// INITIALIZING PORTFOLIO</span>
          <span className="preloader_pct">{progress}%</span>
        </div>

        <div className="preloader_track" aria-hidden="true">
          <div
            className="preloader_fill"
            style={{ width: `${progress}%` }}
          />
        </div> */}
      </div>

      <div className="preloader_curtain-edge" aria-hidden="true" />
    </div>
  )
}
