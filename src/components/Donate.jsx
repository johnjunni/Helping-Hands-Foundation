import { useState } from 'react';
import './Donate.css';

export default function Donate() {
  const [showModal, setShowModal] = useState(false);

  const phone = '+92 333 8953441';
  const whatsappNumber = '+92 333 8953441'; // without leading 0, with country code

  const whatsappMessage = encodeURIComponent(
    'Assalam-o-Alaikum Helping Hands Foundation! Main donation karna chahta/chahti hoon. Please guide karein.'
  );

  return (
    <>
      <section className="donate" id="donate">
        <div className="container donate-inner">
          <h2>
            YOUR <span className="highlight">HELP</span> CAN<br />
            CHANGE A LIFE.
          </h2>
          <p>
            Every rupee you give goes toward health, education, and hope for those
            who need it most.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary btn-lg"
          >
            Donate Now →
          </button>
        </div>
      </section>

      {/* ===== DONATION MODAL ===== */}
      {showModal && (
        <div className="donate-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="donate-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="donate-modal-close"
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <h3>How Would You Like to Donate?</h3>
            <p className="donate-modal-sub">
              Apni sahulat ke mutabiq koi bhi tareeqa chun lein. Hum aapki madad ke
              shukarguzar hain. 🤝
            </p>

            {/* 1. WhatsApp */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="donate-option whatsapp"
            >
              <div className="donate-option-icon">💬</div>
              <div className="donate-option-body">
                <h4>WhatsApp Us</h4>
                <p>{phone} — Direct message karein</p>
              </div>
              <span className="donate-option-arrow">→</span>
            </a>

            {/* 2. Call */}
            <a
              href="tel:+92 333 8953441"
              className="donate-option call"
            >
              <div className="donate-option-icon">📞</div>
              <div className="donate-option-body">
                <h4>Call to Donate</h4>
                <p>{phone} — Baat karein hamari team se</p>
              </div>
              <span className="donate-option-arrow">→</span>
            </a>

            {/* 3. JazzCash / Easypaisa */}
            <div className="donate-option jazzcash">
              <div className="donate-option-icon">📱</div>
              <div className="donate-option-body">
                <h4>JazzCash / Easypaisa</h4>
                <p><strong>Account:</strong> 03110598205</p>
                <p><strong>Title:</strong> Asad Ali</p>
              </div>
            </div>

            {/* 4. Bank Transfer */}
            <div className="donate-option bank">
              <div className="donate-option-icon">🏦</div>
              <div className="donate-option-body">
                <h4>Bank Transfer</h4>
                <p><strong>Bank:</strong> THE BANK OF PUNJAB</p>
                <p><strong>Title:</strong> ASAD ALI</p>
                <p><strong>Account:</strong> PK31BPUN6020331374900010</p>
              </div>
            </div>

            <p className="donate-note">
              ⚠️ "After donating, please send your payment screenshot on WhatsApp to receive your confirmation.".
            </p>
          </div>
        </div>
      )}
    </>
  );
}