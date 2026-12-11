import { useEffect, useRef, useState } from 'react'
import instagramIcon from '../assets/icons/Instagram.svg'
import facebookIcon from '../assets/icons/Facebook.svg'
import useLanguage from '../translations/useLanguage'

const EMAIL = 'naturopatagiglio@gmail.com'
const TOOLTIP_DURATION_MS = 2000
const MAILTO_FALLBACK_MS = 1000

export default function Contacts() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)
  const cancelFallbackRef = useRef<(() => void) | undefined>(undefined)

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current)
      cancelFallbackRef.current?.()
    },
    [],
  )

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      return
    }
    setCopied(true)
    window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setCopied(false), TOOLTIP_DURATION_MS)
  }

  // The mailto: link navigates as usual. A mail app (or a webmail tab) that takes over
  // blurs the window or hides the page, which cancels the fallback; if nothing happens
  // within a second, the address is copied instead.
  function handleEmailClick() {
    cancelFallbackRef.current?.()
    const cancel = () => {
      window.clearTimeout(timer)
      window.removeEventListener('blur', cancel)
      document.removeEventListener('visibilitychange', cancel)
      cancelFallbackRef.current = undefined
    }
    const timer = window.setTimeout(() => {
      cancel()
      void copyEmail()
    }, MAILTO_FALLBACK_MS)
    window.addEventListener('blur', cancel)
    document.addEventListener('visibilitychange', cancel)
    cancelFallbackRef.current = cancel
  }

  return (
    <section id="contacts">
      <div className="site-container contacts-container">
        <div className="contacts-heading">
          <h2>{t('contacts.heading')}</h2>
          <p>{t('contacts.text')}</p>
        </div>
        <div className="contacts-content">
          <dl className="contacts-details">
            <dt>{t('contacts.whatsapp')}</dt>
            <dd>
              <a
                href="https://wa.me/34677164112"
                target="_blank"
                rel="noopener noreferrer"
                className="link-primary link-primary--blue contacts-link"
              >
                +34 677164112
              </a>
            </dd>
            <dt>{t('contacts.email')}</dt>
            <dd className="contacts-copy">
              <a
                href={`mailto:${EMAIL}`}
                onClick={handleEmailClick}
                className="link-primary link-primary--blue contacts-link"
              >
                {EMAIL}
              </a>
              {/* The status region is always in the page (empty, so invisible) and only its
                  content changes: screen readers announce a change inside an existing live
                  region, but often ignore one that appears together with its text. */}
              <span role="status">
                {copied && <span className="contacts-tooltip">{t('contacts.copied')}</span>}
              </span>
            </dd>
            <dt>{t('contacts.social')}</dt>
            <dd className="contacts-social">
              <a
                href="https://instagram.com/naturopata.monica.giglio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <img src={instagramIcon} alt="" />
              </a>
              <a
                href="https://facebook.com/monica.giglio.7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <img src={facebookIcon} alt="" />
              </a>
            </dd>
          </dl>
          <img src="/favicon.svg" alt="" className="contacts-logo" />
        </div>
      </div>
    </section>
  );
}
