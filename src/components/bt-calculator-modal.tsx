"use client";

import { ArrowRight, Calculator, TrendingDown, Wallet, X } from "lucide-react";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

import type { LoanProduct } from "@/data/site-content";

export interface BtAdvisorSummary {
  amount: string;
  message: string;
}

interface BtCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectAdvisor: (summary: BtAdvisorSummary) => void;
  product: LoanProduct;
}

const MIN_BALANCE = 100000;
const MAX_BALANCE = 50000000;
const MIN_CURRENT_RATE = 7;
const MAX_CURRENT_RATE = 24;
const MIN_NEW_RATE = 6.5;
const MAX_NEW_RATE = 20;
const MIN_TENURE = 1;
const MAX_TENURE = 25;

function calcEmi(principal: number, annualRate: number, years: number): number {
  const months = Math.max(1, Math.round(years * 12));
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate <= 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));
}

function formatLakhsCr(value: number): string {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  }
  return `₹${(value / 100000).toFixed(1).replace(/\.0$/, "")} L`;
}

function sliderFillStyle(value: number, min: number, max: number): CSSProperties {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return { "--fill": `${pct.toFixed(2)}%` } as CSSProperties;
}

export function BtCalculatorModal({
  isOpen,
  onClose,
  onConnectAdvisor,
  product,
}: BtCalculatorModalProps) {
  const defaultBalance = Math.min(Math.max(product.preset.amount, MIN_BALANCE), MAX_BALANCE);
  const defaultNewRate = Math.min(Math.max(product.preset.rate, MIN_NEW_RATE), 18);
  const defaultCurrentRate = Math.min(Number((defaultNewRate + 1.75).toFixed(2)), MAX_CURRENT_RATE);
  const defaultTenure = Math.min(Math.max(product.preset.tenureYears, 2), MAX_TENURE);

  const [balance, setBalance] = useState(defaultBalance);
  const [currentRate, setCurrentRate] = useState(defaultCurrentRate);
  const [newRate, setNewRate] = useState(defaultNewRate);
  const [tenureYears, setTenureYears] = useState(defaultTenure);

  useEffect(() => {
    setBalance(defaultBalance);
    setCurrentRate(defaultCurrentRate);
    setNewRate(defaultNewRate);
    setTenureYears(defaultTenure);
  }, [product.slug, defaultBalance, defaultCurrentRate, defaultNewRate, defaultTenure]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const metrics = useMemo(() => {
    const months = tenureYears * 12;
    const currentEmi = calcEmi(balance, currentRate, tenureYears);
    const newEmi = calcEmi(balance, newRate, tenureYears);
    const monthlySavings = Math.max(0, currentEmi - newEmi);
    const totalCurrentInterest = Math.max(0, currentEmi * months - balance);
    const totalNewInterest = Math.max(0, newEmi * months - balance);
    const totalSavings = Math.max(0, totalCurrentInterest - totalNewInterest);
    const rateDrop = Number((currentRate - newRate).toFixed(2));
    const maxInterest = Math.max(totalCurrentInterest, totalNewInterest, 1);
    const currentBarPct = Math.round((totalCurrentInterest / maxInterest) * 100);
    const newBarPct = Math.round((totalNewInterest / maxInterest) * 100);

    return {
      currentEmi,
      newEmi,
      monthlySavings,
      totalCurrentInterest,
      totalNewInterest,
      totalSavings,
      rateDrop,
      currentBarPct,
      newBarPct,
    };
  }, [balance, currentRate, newRate, tenureYears]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div className="bt-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="bt-title">
      <div className="apply-modal-scrim" aria-hidden="true" onMouseDown={onClose} />

      <div className="bt-modal-panel">
        {/* Clean White Organized Header Band */}
        <div className="bt-modal-header">
          <div className="bt-modal-head">
            <span className="bt-modal-eyebrow">
              <Calculator size={12} aria-hidden="true" /> Balance Transfer Calculator
            </span>
            <h2 id="bt-title" className="bt-modal-title">
              Check your <span className="bt-modal-title-accent">potential savings.</span>
            </h2>
            <p className="bt-modal-sub">
              Compare your existing <strong>{product.label}</strong> rate against an indicative
              lower rate.
            </p>
          </div>
          <button
            type="button"
            className="bt-modal-close"
            aria-label="Close balance transfer calculator"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Balanced 2-Column Body */}
        <div className="bt-modal-body">
          <div className="bt-modal-grid">
            {/* Left: Structured Sliders Card */}
            <div className="bt-modal-controls">
              <div className="bt-section-kicker">Adjust Your Loan Details</div>

              <div className="bt-field">
                <div className="bt-field-top">
                  <label htmlFor="bt-balance">Outstanding Balance</label>
                  <span className="bt-value-pill">{formatLakhsCr(balance)}</span>
                </div>
                <input
                  id="bt-balance"
                  type="range"
                  min={MIN_BALANCE}
                  max={MAX_BALANCE}
                  step={50000}
                  value={balance}
                  style={sliderFillStyle(balance, MIN_BALANCE, MAX_BALANCE)}
                  onChange={(e) => setBalance(Number(e.target.value))}
                  className="calc-slider"
                />
                <div className="bt-bounds">
                  <span>₹1 L</span>
                  <span>₹5 Cr</span>
                </div>
              </div>

              <div className="bt-field">
                <div className="bt-field-top">
                  <label htmlFor="bt-current-rate">Current Interest Rate (p.a.)</label>
                  <span className="bt-value-pill">{currentRate.toFixed(2)}%</span>
                </div>
                <input
                  id="bt-current-rate"
                  type="range"
                  min={MIN_CURRENT_RATE}
                  max={MAX_CURRENT_RATE}
                  step={0.1}
                  value={currentRate}
                  style={sliderFillStyle(currentRate, MIN_CURRENT_RATE, MAX_CURRENT_RATE)}
                  onChange={(e) => setCurrentRate(Number(e.target.value))}
                  className="calc-slider"
                />
                <div className="bt-bounds">
                  <span>7.0%</span>
                  <span>24.0%</span>
                </div>
              </div>

              <div className="bt-field">
                <div className="bt-field-top">
                  <label htmlFor="bt-new-rate">Indicative New Rate (p.a.)</label>
                  <span className="bt-value-pill is-accent">{newRate.toFixed(2)}%</span>
                </div>
                <input
                  id="bt-new-rate"
                  type="range"
                  min={MIN_NEW_RATE}
                  max={MAX_NEW_RATE}
                  step={0.1}
                  value={newRate}
                  style={sliderFillStyle(newRate, MIN_NEW_RATE, MAX_NEW_RATE)}
                  onChange={(e) => setNewRate(Number(e.target.value))}
                  className="calc-slider"
                />
                <div className="bt-bounds">
                  <span>6.5%</span>
                  <span>20.0%</span>
                </div>
              </div>

              <div className="bt-field">
                <div className="bt-field-top">
                  <label htmlFor="bt-tenure">Remaining Tenure</label>
                  <span className="bt-value-pill">
                    {tenureYears} {tenureYears === 1 ? "Year" : "Years"}
                  </span>
                </div>
                <input
                  id="bt-tenure"
                  type="range"
                  min={MIN_TENURE}
                  max={MAX_TENURE}
                  step={1}
                  value={tenureYears}
                  style={sliderFillStyle(tenureYears, MIN_TENURE, MAX_TENURE)}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="calc-slider"
                />
                <div className="bt-bounds">
                  <span>1 Yr</span>
                  <span>25 Yrs</span>
                </div>
              </div>
            </div>

            {/* Right: Organized Savings Dashboard */}
            <div className="bt-modal-summary">
              <div className="bt-summary-top">
                <div className="bt-savings-head-row">
                  <span className="bt-savings-label">
                    <TrendingDown size={13} aria-hidden="true" /> Total Interest Savings
                  </span>
                  {metrics.rateDrop > 0 && (
                    <span className="bt-rate-drop-badge">−{metrics.rateDrop.toFixed(2)}% p.a.</span>
                  )}
                </div>

                <strong className="bt-savings-amount">{formatINR(metrics.totalSavings)}</strong>

                {metrics.monthlySavings > 0 ? (
                  <span className="bt-savings-pill">
                    <Wallet size={12} aria-hidden="true" /> Save {formatINR(metrics.monthlySavings)}{" "}
                    / month
                  </span>
                ) : (
                  <span className="bt-savings-hint">
                    Set the new rate lower than your current rate to see savings.
                  </span>
                )}
              </div>

              {/* Interest Comparison Visual Bars */}
              <div className="bt-interest-bars">
                <div className="bt-bar-row">
                  <div className="bt-bar-meta">
                    <span>Current Interest</span>
                    <strong>{formatINR(metrics.totalCurrentInterest)}</strong>
                  </div>
                  <div className="bt-bar-track">
                    <div
                      className="bt-bar-fill is-current"
                      style={{ width: `${metrics.currentBarPct}%` }}
                    />
                  </div>
                </div>
                <div className="bt-bar-row">
                  <div className="bt-bar-meta">
                    <span>New Interest</span>
                    <strong className="bt-new-emi">{formatINR(metrics.totalNewInterest)}</strong>
                  </div>
                  <div className="bt-bar-track">
                    <div
                      className="bt-bar-fill is-new"
                      style={{ width: `${metrics.newBarPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Side-by-Side Monthly EMI Card */}
              <div className="bt-emi-compare">
                <div className="bt-emi-cell">
                  <small>Current EMI</small>
                  <strong>{formatINR(metrics.currentEmi)}</strong>
                </div>
                <span className="bt-emi-arrow-wrap" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
                <div className="bt-emi-cell">
                  <small>New EMI</small>
                  <strong className="bt-new-emi">{formatINR(metrics.newEmi)}</strong>
                </div>
              </div>

              {/* Bottom Action Group */}
              <div className="bt-summary-footer">
                <button
                  type="button"
                  className="btn-primary bt-advisor-btn"
                  onClick={() => {
                    const tenureText = `${tenureYears} ${tenureYears === 1 ? "Yr" : "Yrs"}`;
                    const summary: BtAdvisorSummary = {
                      amount: formatINR(balance),
                      message: `Balance Transfer Enquiry (${product.label})\nOutstanding Balance: ${formatINR(balance)} | Current Rate: ${currentRate.toFixed(2)}% p.a. → New Rate: ${newRate.toFixed(2)}% p.a. | Tenure: ${tenureText} | Est. Total Savings: ${formatINR(metrics.totalSavings)} (${formatINR(metrics.monthlySavings)}/month)`,
                    };
                    onClose();
                    onConnectAdvisor(summary);
                  }}
                >
                  Connect with an Advisor <ArrowRight size={16} aria-hidden="true" />
                </button>

                <p className="bt-disclaimer">
                  Indicative estimate only. T &amp; C: All loans are at the discretion of the
                  respective lenders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
