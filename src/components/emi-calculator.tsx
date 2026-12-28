"use client";

import { ArrowRight, Calculator, Info } from "lucide-react";
import { useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { LOAN_PRODUCTS } from "@/data/site-content";

export interface EmiEstimateSummary {
  amount: string;
  message: string;
}

interface EmiCalculatorProps {
  onApplyEstimate?: (productId: string, amount: number, summary: EmiEstimateSummary) => void;
  defaultProductId?: string;
}

const PRESET_IDS = [
  "business-loan",
  "home-loans",
  "loan-against-property",
  "car-refinance",
  "working-capital",
  "equipment-loans",
];

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatCompactINR(amount: number): string {
  if (amount >= 10000000) {
    const crores = amount / 10000000;
    return `₹${crores % 1 === 0 ? crores.toFixed(0) : crores.toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)} L`;
  }
  return inrFormatter.format(amount);
}

export function EmiCalculator({
  onApplyEstimate,
  defaultProductId = "home-loans",
}: EmiCalculatorProps) {
  const presets = useMemo(() => LOAN_PRODUCTS.filter((item) => PRESET_IDS.includes(item.id)), []);

  const initialProduct =
    presets.find((item) => item.id === defaultProductId) ?? presets[0] ?? LOAN_PRODUCTS[0]!;
  const [selectedId, setSelectedId] = useState<string>(initialProduct.id);
  const [amount, setAmount] = useState<number>(initialProduct.preset.amount);
  const [rate, setRate] = useState<number>(initialProduct.preset.rate);
  const [tenureYears, setTenureYears] = useState<number>(initialProduct.preset.tenureYears);

  const activeProduct = presets.find((item) => item.id === selectedId) ?? initialProduct;

  const handleSelectPreset = (productId: string) => {
    const found = presets.find((item) => item.id === productId);
    if (!found) return;
    setSelectedId(found.id);
    setAmount(found.preset.amount);
    setRate(found.preset.rate);
    setTenureYears(found.preset.tenureYears);
  };

  const { monthlyEmi, totalInterest, totalPayable, principalPct, interestPct } = useMemo(() => {
    const monthlyRate = rate / 12 / 100;
    const months = tenureYears * 12;

    if (monthlyRate <= 0 || months <= 0) {
      const emi = months > 0 ? amount / months : amount;
      return {
        monthlyEmi: Math.round(emi),
        totalInterest: 0,
        totalPayable: Math.round(amount),
        principalPct: 100,
        interestPct: 0,
      };
    }

    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (amount * monthlyRate * factor) / (factor - 1);
    const payable = emi * months;
    const interest = payable - amount;
    const pPct = payable > 0 ? (amount / payable) * 100 : 100;

    return {
      monthlyEmi: Math.round(emi),
      totalInterest: Math.round(interest),
      totalPayable: Math.round(payable),
      principalPct: Math.round(pPct),
      interestPct: Math.max(0, 100 - Math.round(pPct)),
    };
  }, [amount, rate, tenureYears]);

  const chartData = [
    { name: "Principal Amount", value: Math.round(amount), color: "#18181B" },
    { name: "Total Interest", value: Math.max(0, totalInterest), color: "#E00000" },
  ];

  const amountFill =
    ((amount - activeProduct.preset.minAmount) /
      Math.max(1, activeProduct.preset.maxAmount - activeProduct.preset.minAmount)) *
    100;
  const rateFill = ((rate - 7) / (24 - 7)) * 100;
  const tenureFill = ((tenureYears - 1) / (30 - 1)) * 100;

  return (
    <div className="calc-shell">
      <div className="calc-presets" role="tablist" aria-label="Select loan type preset">
        {presets.map((preset) => {
          const isActive = preset.id === activeProduct.id;
          return (
            <button
              key={preset.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`calc-preset-btn${isActive ? " is-active" : ""}`}
              onClick={() => handleSelectPreset(preset.id)}
            >
              {preset.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="calc-grid">
        <div className="calc-controls">
          <div className="calc-field">
            <div className="calc-field-top">
              <label htmlFor="emi-amount">Loan Amount</label>
              <span className="calc-value-pill">{formatCompactINR(amount)}</span>
            </div>
            <input
              id="emi-amount"
              type="range"
              className="calc-slider"
              min={activeProduct.preset.minAmount}
              max={activeProduct.preset.maxAmount}
              step={activeProduct.preset.step}
              value={amount}
              style={
                { "--fill": `${Math.min(100, Math.max(0, amountFill))}%` } as React.CSSProperties
              }
              onChange={(event) => setAmount(Number(event.target.value))}
            />
            <div className="calc-bounds">
              <span>{formatCompactINR(activeProduct.preset.minAmount)}</span>
              <span>{inrFormatter.format(amount)}</span>
              <span>{formatCompactINR(activeProduct.preset.maxAmount)}</span>
            </div>
          </div>

          <div className="calc-field">
            <div className="calc-field-top">
              <label htmlFor="emi-rate">Indicative Interest Rate (p.a.)</label>
              <span className="calc-value-pill">{rate.toFixed(2)}%</span>
            </div>
            <input
              id="emi-rate"
              type="range"
              className="calc-slider"
              min={7}
              max={24}
              step={0.05}
              value={rate}
              style={
                { "--fill": `${Math.min(100, Math.max(0, rateFill))}%` } as React.CSSProperties
              }
              onChange={(event) => setRate(Number(event.target.value))}
            />
            <div className="calc-bounds">
              <span>7.0%</span>
              <span>{rate.toFixed(2)}% per annum</span>
              <span>24.0%</span>
            </div>
          </div>

          <div className="calc-field">
            <div className="calc-field-top">
              <label htmlFor="emi-tenure">Repayment Tenure</label>
              <span className="calc-value-pill">
                {tenureYears} {tenureYears === 1 ? "Year" : "Years"}
              </span>
            </div>
            <input
              id="emi-tenure"
              type="range"
              className="calc-slider"
              min={1}
              max={30}
              step={1}
              value={tenureYears}
              style={
                { "--fill": `${Math.min(100, Math.max(0, tenureFill))}%` } as React.CSSProperties
              }
              onChange={(event) => setTenureYears(Number(event.target.value))}
            />
            <div className="calc-bounds">
              <span>1 Yr</span>
              <span>{tenureYears * 12} monthly installments</span>
              <span>30 Yrs</span>
            </div>
          </div>

          <p className="calc-disclaimer">
            <Info size={14} aria-hidden="true" />
            <span>
              Indicative planning estimate for <strong>{activeProduct.label}</strong> (brochure
              range: {activeProduct.amountRange}, {activeProduct.rateFrom}).{" "}
              {activeProduct.rateNote}
            </span>
          </p>
        </div>

        <div className="calc-results">
          <div className="calc-emi-banner">
            <span className="calc-emi-label">
              <Calculator size={14} aria-hidden="true" /> Estimated Monthly EMI
            </span>
            <strong className="calc-emi-figure">{inrFormatter.format(monthlyEmi)}</strong>
            <span className="calc-emi-sub">
              {activeProduct.label} · {tenureYears} {tenureYears === 1 ? "year" : "years"} at{" "}
              {rate.toFixed(2)}% p.a.
            </span>
          </div>

          <div className="calc-chart-row">
            <div className="calc-donut-wrap" aria-hidden="true">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="64%"
                    outerRadius="94%"
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => inrFormatter.format(value)}
                    contentStyle={{
                      borderRadius: "0.75rem",
                      border: "1px solid #E2E8F0",
                      fontSize: "0.78rem",
                      boxShadow: "0 8px 24px rgba(20,20,22,0.14)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="calc-donut-center">
                <span>Principal</span>
                <strong>{principalPct}%</strong>
              </div>
            </div>

            <div className="calc-breakdown">
              <div className="calc-breakdown-item">
                <span className="calc-dot calc-dot-principal" />
                <div>
                  <small>Principal Amount ({principalPct}%)</small>
                  <strong>{inrFormatter.format(amount)}</strong>
                </div>
              </div>
              <div className="calc-breakdown-item">
                <span className="calc-dot calc-dot-interest" />
                <div>
                  <small>Total Interest ({interestPct}%)</small>
                  <strong>{inrFormatter.format(totalInterest)}</strong>
                </div>
              </div>
              <div className="calc-breakdown-divider" />
              <div className="calc-breakdown-total">
                <small>Total Amount Payable</small>
                <strong>{inrFormatter.format(totalPayable)}</strong>
              </div>
            </div>
          </div>

          {onApplyEstimate && (
            <button
              type="button"
              className="btn-primary calc-cta"
              onClick={() => {
                const tenureText = `${tenureYears} ${tenureYears === 1 ? "Yr" : "Yrs"}`;
                const formattedAmount = inrFormatter.format(amount);
                onApplyEstimate(activeProduct.id, amount, {
                  amount: formattedAmount,
                  message: `EMI Estimate (${activeProduct.label})\nLoan Amount: ${formattedAmount} | Rate: ${rate.toFixed(2)}% p.a. | Tenure: ${tenureText} | Est. Monthly EMI: ${inrFormatter.format(monthlyEmi)} | Total Interest: ${inrFormatter.format(totalInterest)}`,
                });
              }}
            >
              Discuss this estimate with an advisor <ArrowRight size={17} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
