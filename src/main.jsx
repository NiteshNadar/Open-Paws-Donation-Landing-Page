import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Check,
  CircleCheck,
  HeartHandshake,
  House,
  LockKeyhole,
  PawPrint,
  ReceiptText,
  ShieldCheck,
  Stethoscope,
  Utensils
} from 'lucide-react';
import './styles.css';

const amounts = [15, 35, 75, 150];
const impactByAmount = {
  15: ['Provides a full day of nutritious food for a shelter dog or cat', Utensils],
  35: ['Provides medical vaccinations for a newly arrived pet', ShieldCheck],
  75: ['Provides a cozy bed, toys, and a microchip for safe recovery', House],
  150: ['Provides emergency veterinary care for an injured animal', Stethoscope]
};

function formatAmount(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: amount % 1 ? 2 : 0
  }).format(amount);
}

function App() {
  const [amount, setAmount] = useState(35);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState('once');
  const [email, setEmail] = useState('');
  const [dedication, setDedication] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const path = window.location.pathname;

  const selectedAmount = useMemo(() => {
    if (customAmount.trim()) {
      return Number(customAmount);
    }

    return amount;
  }, [amount, customAmount]);

  if (path === '/success') {
    return <ResultPage tone="success" />;
  }

  if (path === '/cancel') {
    return <ResultPage tone="cancel" />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');

    if (!Number.isFinite(selectedAmount) || selectedAmount < 1 || selectedAmount > 100000) {
      setMessage('Choose an amount between $1 and $100,000.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: selectedAmount,
          frequency,
          email,
          dedication
        })
      });

      let data = {};
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        try {
          data = await response.json();
        } catch {
          // Ignore parse errors to fallback gracefully
        }
      }

      if (!response.ok) {
        throw new Error(data.error || 'Checkout connection failed.');
      }

      window.location.assign(data.url);
    } catch (error) {
      console.error('Checkout error:', error);
      const isDemoMode = error.message.includes('unavailable') || error.message.includes('not configured');
      setMessage(
        isDemoMode
          ? 'Our secure payment checkout is temporarily offline. Please try again in a few minutes.'
          : 'We could not start secure checkout. Please check your connection and try again.'
      );
      setIsSubmitting(false);
    }
  }

  return (
    <main className="site-shell">
      <a className="skip-link" href="#donate">Skip to donation form</a>

      <section id="top" className="hero">
        <div className="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=80"
            srcSet="
              https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=600&q=80 600w,
              https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=80 1200w,
              https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1800&q=80 1800w
            "
            sizes="100vw"
            alt="A happy shelter dog playing"
            fetchPriority="high"
          />
        </div>

        <header className="site-header">
          <a href="#top" className="brand" aria-label="Open Paws home">
            <span className="brand-mark"><PawPrint size={21} strokeWidth={2.6} /></span>
            <span>Open Paws</span>
          </a>
          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#impact">Impact</a>
            <a href="#trust">Trust</a>
            <a className="nav-donate" href="#donate">Donate</a>
          </nav>
        </header>

        <div className="hero-content">
          <p className="hero-kicker"><span>Why we exist</span></p>
          <h1>Every animal deserves a safe night.</h1>
          <p className="hero-copy">
            We believe every shelter pet deserves food, medical care, and a warm bed.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#donate">
              Fund care now
              <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a className="button button-on-dark" href="#impact">See how we help</a>
          </div>
        </div>


      </section>

      <section id="impact" className="impact-section">
        <div className="section-grid">
          <div className="section-intro">
            <h2>How we help: We rescue and protect pets 24/7.</h2>
            <p>
              Our team provides round-the-clock shelter, medicine, and rehabilitation.
            </p>
          </div>

          <dl className="impact-stats">
            {[
              ['2,800+', 'healthy meals served'],
              ['420', 'medical vaccinations given'],
              ['91', 'pets adopted into loving homes']
            ].map(([metric, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{metric}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="donate" className="donate-section">
        <div className="donate-layout">
          <div className="donate-story">
            <h2>What we do: Your gift funds direct care.</h2>
            <p className="donate-lead">
              Your donation goes directly to meals, warm blankets, and medical treatment.
            </p>

            <div className="impact-menu" aria-label="What donation amounts can provide">
              {amounts.map((item) => {
                const [description, Icon] = impactByAmount[item];
                return (
                  <div className="impact-row" key={item}>
                    <Icon size={22} aria-hidden="true" />
                    <strong>{formatAmount(item)}</strong>
                    <span>{description}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="donation-form" noValidate>
            <div className="form-heading">
              <div>
                <p className="form-eyebrow"><LockKeyhole size={15} /> Secure donation</p>
                <p>Processed instantly via Stripe</p>
              </div>
              <output className="amount-receipt" aria-live="polite">
                <span>Your gift</span>
                <strong key={`${selectedAmount}-${frequency}`} className="amount-animate">
                  {Number.isFinite(selectedAmount) && selectedAmount > 0 ? formatAmount(selectedAmount) : '$0'}
                  {frequency === 'monthly' ? <small>/month</small> : null}
                </strong>
              </output>
            </div>

            <fieldset>
              <legend>How often would you like to give?</legend>
              <div className="choice-grid choice-grid-two">
                {[
                  ['once', 'One time'],
                  ['monthly', 'Monthly']
                ].map(([value, label]) => (
                  <label className="choice" key={value}>
                    <input
                      type="radio"
                      name="frequency"
                      value={value}
                      checked={frequency === value}
                      onChange={() => setFrequency(value)}
                    />
                    <span><Check size={17} />{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Choose an amount</legend>
              <div className="choice-grid choice-grid-four">
                {amounts.map((item) => (
                  <label className="choice amount-choice" key={item}>
                    <input
                      type="radio"
                      name="amount"
                      value={item}
                      checked={!customAmount && amount === item}
                      onChange={() => {
                        setAmount(item);
                        setCustomAmount('');
                      }}
                    />
                    <span><Check size={16} />{formatAmount(item)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="field">
              <span>Or enter another amount</span>
              <span className="currency-field">
                <span aria-hidden="true">$</span>
                <input
                  type="number"
                  min="1"
                  max="100000"
                  step="1"
                  inputMode="decimal"
                  placeholder="Other amount"
                  aria-label="Custom donation amount in US dollars"
                  value={customAmount}
                  onChange={(event) => {
                    const val = event.target.value;
                    if (val === '') {
                      setCustomAmount('');
                      return;
                    }
                    const digitsOnly = val.replace(/\D/g, '');
                    if (digitsOnly === '') {
                      setCustomAmount('');
                      return;
                    }
                    const num = Number(digitsOnly);
                    if (num <= 100000) {
                      setCustomAmount(digitsOnly);
                    }
                  }}
                />
              </span>
            </label>

            <label className="field">
              <span>Email address for receipt <small>Optional</small></span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>

            <label className="field">
              <span>Dedication: In honor or memory of a pet or person <small>Optional</small></span>
              <textarea
                placeholder="In honor of..."
                maxLength={180}
                value={dedication}
                onChange={(event) => setDedication(event.target.value)}
              />
              <small className="character-count">{dedication.length}/180</small>
            </label>

            <button className="button button-primary submit-button" type="submit" disabled={isSubmitting}>
              <HeartHandshake size={20} aria-hidden="true" />
              {isSubmitting ? 'Connecting securely...' : `Donate ${formatAmount(selectedAmount || 0)}`}
            </button>

            <p className="security-note">
              <ShieldCheck size={19} aria-hidden="true" />
              Your payment is secure and never saved on this website.
            </p>

            {message ? (
              <p className="form-message" role="alert">
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <section id="trust" className="trust-section">
        <div className="trust-heading">
          <h2>We show you exactly how your donation helps.</h2>
        </div>
        <div className="trust-list">
          {[
            [ReceiptText, 'Immediate email receipt', 'We will email you a clear receipt as soon as your donation is completed.'],
            [CircleCheck, 'Clear donation tracking', 'We keep a clear record of your donation details so you know it was received.'],
            [PawPrint, 'Direct support for animals', 'Your gift funds meals, medical care, and finding pets new homes.']
          ].map(([Icon, title, body]) => (
            <article key={title}>
              <Icon size={25} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer-grid">
          <div className="site-footer-brand-col">
            <a href="#top" className="brand" aria-label="Open Paws home">
              <span className="brand-mark"><PawPrint size={21} /></span>
              <span>Open Paws</span>
            </a>
            <p>
              We are a local shelter dedicated to rescuing and caring for pets in need.
            </p>
          </div>
          
          <div className="site-footer-nav-col">
            <h4>Quick Links</h4>
            <nav aria-label="Footer navigation">
              <a href="#impact">Our Impact</a>
              <a href="#trust">Trust & Safety</a>
              <a href="#donate">Make a Donation</a>
            </nav>
          </div>
          
          <div className="site-footer-contact-col">
            <h4>Contact Us</h4>
            <p>
              123 Care Lane<br />
              Shelter Hill, SH 12345<br />
              <a href="mailto:give@openpaws.org">give@openpaws.org</a>
            </p>
          </div>
        </div>
        
        <hr className="site-footer-divider" />
        
        <div className="site-footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Open Paws. Donations are tax-deductible.
          </p>
          <a href="#top" className="site-footer-back-to-top">
            Back to Top
            <ArrowRight size={16} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}

function ResultPage({ tone }) {
  const isSuccess = tone === 'success';
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(isSuccess);

  useEffect(() => {
    if (!isSuccess) return;

    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');

    if (!sessionId) {
      setLoading(false);
      return;
    }

    fetch(`/api/checkout-session/${sessionId}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setSession(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [isSuccess]);

  const dateStr = useMemo(() => {
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium'
    }).format(new Date());
  }, []);

  return (
    <main className={`result-layout ${isSuccess ? 'result-success-theme' : 'result-cancel-theme'}`}>
      <section className="result-content-container">
        <div className="result-content-card">
          <span className="result-icon-badge">
            {isSuccess ? <CircleCheck size={28} /> : <PawPrint size={28} />}
          </span>
          
          <h1 className="result-title">
            {isSuccess ? 'You made tonight safer.' : 'Your gift is still open.'}
          </h1>
          
          <p className="result-intro-text">
            {isSuccess
              ? 'Thank you! Your donation feeds, treats, and shelters pets in need.'
              : 'No charges were made. Return to the page whenever you are ready.'}
          </p>

          {isSuccess && (
            <div className="receipt-ticket">
              <div className="receipt-header">
                <h3>Donation Receipt</h3>
                <span className="receipt-status-badge">Secure Payment</span>
              </div>
              
              <div className="receipt-body">
                <div className="receipt-row-item">
                  <span>Date</span>
                  <strong>{dateStr}</strong>
                </div>
                <div className="receipt-row-item">
                  <span>Destination</span>
                  <strong>Open Paws Shelter Care</strong>
                </div>
                {loading ? (
                  <div className="receipt-loading">Retrieving receipt details...</div>
                ) : session ? (
                  <>
                    <div className="receipt-row-item">
                      <span>Amount</span>
                      <strong>{formatAmount(session.amount)}</strong>
                    </div>
                    <div className="receipt-row-item">
                      <span>Frequency</span>
                      <strong className="capitalize">{session.frequency === 'monthly' ? 'Monthly Support' : 'One-time'}</strong>
                    </div>
                    {session.email && (
                      <div className="receipt-row-item">
                        <span>Receipt Sent To</span>
                        <strong className="receipt-email-text">{session.email}</strong>
                      </div>
                    )}
                    {session.dedication && (
                      <div className="receipt-dedication-block">
                        <span>Dedication</span>
                        <p>&ldquo;{session.dedication}&rdquo;</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="receipt-row-item">
                    <span>Donation Details</span>
                    <strong>Processed via checkout</strong>
                  </div>
                )}
              </div>
              <div className="receipt-footer">
                <p>Open Paws is a charity. Your donation is tax-deductible.</p>
              </div>
            </div>
          )}

          <div className="result-actions">
            <a className="button button-primary" href={isSuccess ? '/' : '/#donate'}>
              {isSuccess ? 'Return to home page' : 'Return to donation page'}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
