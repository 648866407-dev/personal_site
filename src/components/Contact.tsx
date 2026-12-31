import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  MailIcon,
} from './Icons';
import styles from './Contact.module.css';

type CopyStatus = 'idle' | 'copied' | 'failed';

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Permission denied or clipboard busy — try the legacy fallback below.
    }
  }

  try {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '0';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    return copied;
  } catch {
    return false;
  }
}

export function Contact() {
  const { contact } = site;
  const [status, setStatus] = useState<CopyStatus>('idle');
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const copied = await copyToClipboard(site.email);
    setStatus(copied ? 'copied' : 'failed');

    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => {
      setStatus('idle');
      resetTimer.current = null;
    }, 2800);
  };

  const statusMessage =
    status === 'copied'
      ? contact.copiedLabel
      : status === 'failed'
        ? contact.copyFailedLabel
        : '';

  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container">
        <div className={styles.panel} data-reveal>
          <div className={styles.content}>
            <p className="eyebrow">
              <span className="eyebrow__index">03</span>
              <span className="eyebrow__rule" aria-hidden="true" />
              {contact.eyebrow}
            </p>

            <h2 id="contact-title" className={styles.title}>
              <span>{contact.title.lead}</span>
              <span className={styles.titleAccent}>{contact.title.accent}</span>
            </h2>

            <p className={styles.body}>{contact.body}</p>

            <div className={styles.actions}>
              <a className={styles.emailBtn} href={`mailto:${site.email}`}>
                <span className={styles.emailIcon} aria-hidden="true">
                  <MailIcon size={20} />
                </span>
                <span className={styles.emailText}>
                  <span className={styles.emailLabel}>{contact.emailLabel}</span>
                  <span className={styles.emailAddress}>{site.email}</span>
                </span>
                <ArrowUpRightIcon size={19} />
              </a>

              <button
                type="button"
                className={`${styles.copyBtn} ${
                  status === 'copied' ? styles.copyBtnDone : ''
                }`}
                onClick={handleCopy}
              >
                {status === 'copied' ? (
                  <CheckIcon size={16} />
                ) : (
                  <CopyIcon size={16} />
                )}
                <span>{contact.copyLabel}</span>
              </button>
            </div>

            <p
              id="copy-status"
              className={`${styles.status} ${
                status === 'failed' ? styles.statusError : ''
              }`}
              role="status"
              aria-live="polite"
            >
              {statusMessage}
            </p>

            <a
              className={styles.githubLink}
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={17} />
              <span className={styles.githubText}>{contact.githubLabel}</span>
              <ArrowUpRightIcon size={14} />
              <span className="sr-only">（{site.work.externalHint}）</span>
            </a>
          </div>

          <div className={styles.art} aria-hidden="true">
            <div className={styles.rings}>
              <span className={styles.ringDotA} />
              <span className={styles.ringDotB} />
            </div>
            <div className={styles.orbGlow} />
            <div className={styles.orb}>
              <span className={styles.orbShine} />
              <span className={styles.orbHorizon} />
            </div>
            <span className={`${styles.plus} ${styles.plusA}`}>+</span>
            <span className={`${styles.plus} ${styles.plusB}`}>+</span>
            <span className={styles.artCaption}>SAY HELLO — 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
