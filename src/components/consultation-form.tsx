"use client";

import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  Phone,
  RotateCcw,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { CONTACT, LOAN_PRODUCTS } from "@/data/site-content";
import { executeRecaptcha, loadRecaptchaScript } from "@/lib/recaptcha";
import { validateFullName, validateIndianMobile, validateOptionalEmail } from "@/lib/validation";

interface ConsultationFormProps {
  selectedProductId: string;
  estimatedAmount?: string;
  initialMessage?: string;
  onProductChange?: (productId: string) => void;
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  productId?: string;
}

export function ConsultationForm({
  selectedProductId,
  estimatedAmount = "",
  initialMessage = "",
  onProductChange,
  heading = "Request a Loan Consultation",
  subheading = "Share your requirement and connect with our advisory team via email or a direct callback.",
  compact = false,
}: ConsultationFormProps) {
  const [internalProductId, setInternalProductId] = useState(selectedProductId);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState(estimatedAmount);
  const [city, setCity] = useState("Chennai");
  const [message, setMessage] = useState(initialMessage);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [website, setWebsite] = useState("");
  const [isProductOpen, setIsProductOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isProductOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsProductOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isProductOpen]);

  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
    if (siteKey) {
      void loadRecaptchaScript(siteKey).catch(() => undefined);
    }
  }, []);

  const activeProductId = onProductChange ? selectedProductId : internalProductId;

  useEffect(() => {
    if (estimatedAmount) {
      setAmount(estimatedAmount);
    }
  }, [estimatedAmount]);

  const selectedProduct =
    LOAN_PRODUCTS.find((item) => item.id === activeProductId)?.label ?? "General Loan Advisory";

  const handleProductSelect = (nextId: string) => {
    if (onProductChange) {
      onProductChange(nextId);
    } else {
      setInternalProductId(nextId);
    }
    if (errors.productId) {
      setErrors((prev) => ({ ...prev, productId: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameError = validateFullName(fullName);
    if (nameError) nextErrors.fullName = nameError;

    const phoneError = validateIndianMobile(phone);
    if (phoneError) nextErrors.phone = phoneError;

    const emailError = validateOptionalEmail(email);
    if (emailError) nextErrors.email = emailError;

    if (!activeProductId) {
      nextErrors.productId = "Please select a financial solution.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const recaptchaToken = await executeRecaptcha("enquiry_submit");

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim(),
          productId: activeProductId,
          amount: amount.trim(),
          message: message.trim(),
          website,
          recaptchaToken,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setSubmitError(
          data.error ?? "Unable to send your enquiry right now. Please try again or call us.",
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while sending your enquiry. Please try again or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const summaryLines = [
    `Hello CLICK4LOANS Team,`,
    ``,
    `Name: ${fullName.trim()}`,
    `Phone: ${phone.trim()}`,
    `City: ${city.trim() || "Not specified"}`,
    `Email: ${email.trim() || "Not provided"}`,
    `Requirement: ${selectedProduct}`,
    `Approximate Amount: ${amount.trim() || "To be discussed"}`,
    message.trim() ? `Notes: ${message.trim()}` : null,
  ].filter((line): line is string => line !== null);

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Loan Enquiry: ${selectedProduct} (${fullName.trim()})`,
  )}&body=${encodeURIComponent(summaryLines.join("\n"))}`;

  if (submitted) {
    return (
      <div className="form-card form-success" role="status" aria-live="polite">
        <span className="form-success-icon">
          <CheckCircle2 size={28} aria-hidden="true" />
        </span>
        <h3>Enquiry Sent Successfully</h3>
        <p>
          Thank you, <strong>{fullName.trim()}</strong>. Your <strong>{selectedProduct}</strong>{" "}
          enquiry has been emailed to our advisory desk. Our team will reach out shortly.
        </p>

        <div className="form-summary-box">
          <div>
            <span>Requirement</span>
            <strong>{selectedProduct}</strong>
          </div>
          <div>
            <span>Phone</span>
            <strong>{phone.trim()}</strong>
          </div>
          {amount.trim() && (
            <div>
              <span>Amount</span>
              <strong>{amount.trim()}</strong>
            </div>
          )}
          <div>
            <span>City</span>
            <strong>{city}</strong>
          </div>
        </div>

        <div className="form-success-actions">
          <a className="btn-primary" href={mailtoHref}>
            <Mail size={16} aria-hidden="true" /> Send via Email <ArrowUpRight size={14} />
          </a>
          <a className="btn-secondary-light" href={CONTACT.phoneHref}>
            <Phone size={15} aria-hidden="true" /> Call {CONTACT.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          className="form-reset-btn"
          onClick={() => {
            setSubmitted(false);
            setErrors({});
          }}
        >
          <RotateCcw size={14} aria-hidden="true" /> Edit enquiry details
        </button>
      </div>
    );
  }

  return (
    <form
      className={`form-card${compact ? " form-card-compact" : ""}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {!compact && (
        <div className="form-card-header">
          <h3>{heading}</h3>
          <p>{subheading}</p>
        </div>
      )}

      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor={`inq-name-${activeProductId}`}>Full Name *</label>
          <input
            id={`inq-name-${activeProductId}`}
            type="text"
            placeholder="Your full name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <span className="form-error">{errors.fullName}</span>}
        </div>

        <div className="form-field">
          <label htmlFor={`inq-phone-${activeProductId}`}>Mobile Number *</label>
          <input
            id={`inq-phone-${activeProductId}`}
            type="tel"
            inputMode="tel"
            maxLength={16}
            placeholder="+91 98XXX XXXXX"
            value={phone}
            onChange={(event) => {
              const cleaned = event.target.value.replace(/[^\d+\s-]/g, "");
              setPhone(cleaned);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label htmlFor={`inq-email-${activeProductId}`}>Email Address</label>
          <input
            id={`inq-email-${activeProductId}`}
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <label htmlFor={`inq-city-${activeProductId}`}>City / Location</label>
          <input
            id={`inq-city-${activeProductId}`}
            type="text"
            placeholder="e.g. Chennai"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label id={`inq-product-label-${activeProductId}`}>Loan / Financial Solution *</label>
          <div className="custom-select" ref={dropdownRef}>
            <button
              type="button"
              id={`inq-product-${activeProductId}`}
              className={`custom-select-trigger${isProductOpen ? " is-open" : ""}`}
              aria-haspopup="listbox"
              aria-expanded={isProductOpen}
              aria-labelledby={`inq-product-label-${activeProductId}`}
              aria-invalid={Boolean(errors.productId)}
              onClick={() => setIsProductOpen((prev) => !prev)}
            >
              <span className="custom-select-value">{selectedProduct}</span>
              <ChevronDown
                size={16}
                className={`custom-select-chevron${isProductOpen ? " is-rotated" : ""}`}
                aria-hidden="true"
              />
            </button>

            {isProductOpen && (
              <div className="custom-select-menu" role="listbox" aria-label="Select loan solution">
                {(
                  [
                    { key: "retail", label: "Retail Loans" },
                    { key: "corporate", label: "Corporate Financial Solutions" },
                  ] as const
                ).map((group) => (
                  <div className="custom-select-group" key={group.key}>
                    <div className="custom-select-group-label">{group.label}</div>
                    {LOAN_PRODUCTS.filter((item) => item.category === group.key).map((item) => {
                      const isSelected = item.id === activeProductId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          className={`custom-select-option${isSelected ? " is-selected" : ""}`}
                          onClick={() => {
                            handleProductSelect(item.id);
                            setIsProductOpen(false);
                          }}
                        >
                          <span>{item.label}</span>
                          {isSelected && (
                            <Check size={15} className="custom-select-check" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
          {errors.productId && <span className="form-error">{errors.productId}</span>}
        </div>

        <div className="form-field">
          <label htmlFor={`inq-amount-${activeProductId}`}>Approximate Amount</label>
          <input
            id={`inq-amount-${activeProductId}`}
            type="text"
            placeholder="e.g. ₹25 Lakhs"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor={`inq-message-${activeProductId}`}>Brief Requirement (Optional)</label>
        <textarea
          id={`inq-message-${activeProductId}`}
          rows={compact ? 2 : 3}
          placeholder="Tell us about your goal, existing loan (for Switch & Save), or business stage..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <button type="submit" className="btn-primary form-submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden="true" /> Sending Enquiry...
          </>
        ) : (
          <>
            Submit Enquiry <ArrowUpRight size={17} aria-hidden="true" />
          </>
        )}
      </button>

      {/* Hidden honeypot input for basic spam protection */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
      >
        <label htmlFor={`inq-website-${activeProductId}`}>Website</label>
        <input
          id={`inq-website-${activeProductId}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          style={{
            marginTop: "0.75rem",
            padding: "0.75rem 0.9rem",
            borderRadius: "0.65rem",
            border: "1px solid rgba(220, 0, 0, 0.25)",
            background: "rgba(220, 0, 0, 0.06)",
            color: "#b91c1c",
            fontSize: "0.82rem",
            lineHeight: 1.45,
          }}
        >
          <div>{submitError}</div>
          <div style={{ marginTop: "0.45rem", display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
            <a href={mailtoHref} style={{ color: "#b91c1c", fontWeight: 600 }}>
              Send via Email instead →
            </a>
            <a href={CONTACT.phoneHref} style={{ color: "#141416", fontWeight: 600 }}>
              Call {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      {!compact && (
        <p className="form-footnote">
          Direct email: <a href={CONTACT.emailHref}>{CONTACT.email}</a>
        </p>
      )}

      {Boolean(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim()) && (
        <p className="form-recaptcha-note">
          Protected by Google reCAPTCHA v3 ·{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Privacy
          </a>{" "}
          ·{" "}
          <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">
            Terms
          </a>
        </p>
      )}
    </form>
  );
}
