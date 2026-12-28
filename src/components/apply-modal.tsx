"use client";

import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { ConsultationForm } from "@/components/consultation-form";
import { LOAN_PRODUCTS } from "@/data/site-content";

export interface ApplyModalOptions {
  amount?: string;
  message?: string;
  eyebrow?: string;
}

interface ApplyModalContextValue {
  openApplyModal: (productId?: string, options?: ApplyModalOptions) => void;
  closeApplyModal: () => void;
}

const ApplyModalContext = createContext<ApplyModalContextValue | null>(null);

export function useApplyModal(): ApplyModalContextValue {
  const ctx = useContext(ApplyModalContext);
  if (!ctx) {
    throw new Error("useApplyModal must be used inside ApplyModalProvider");
  }
  return ctx;
}

export function ApplyModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string>("home-loans");
  const [prefillAmount, setPrefillAmount] = useState("");
  const [prefillMessage, setPrefillMessage] = useState("");
  const [modalEyebrow, setModalEyebrow] = useState("Quick Loan Enquiry");
  const [openSeq, setOpenSeq] = useState(0);

  const openApplyModal = useCallback((productId?: string, options?: ApplyModalOptions) => {
    const valid =
      productId && LOAN_PRODUCTS.some((item) => item.id === productId) ? productId : "home-loans";
    setSelectedProductId(valid);
    setPrefillAmount(options?.amount ?? "");
    setPrefillMessage(options?.message ?? "");
    setModalEyebrow(options?.eyebrow ?? "Quick Loan Enquiry");
    setOpenSeq((seq) => seq + 1);
    setIsOpen(true);
  }, []);

  const closeApplyModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  const productLabel =
    LOAN_PRODUCTS.find((item) => item.id === selectedProductId)?.label ?? "Loan Application";

  return (
    <ApplyModalContext.Provider value={{ openApplyModal, closeApplyModal }}>
      {children}

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="apply-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-title"
          >
            <div className="apply-modal-scrim" aria-hidden="true" onMouseDown={closeApplyModal} />
            <div className="apply-modal-panel">
              <div className="apply-modal-header">
                <div>
                  <span className="apply-modal-eyebrow">{modalEyebrow}</span>
                  <h2 id="apply-modal-title" className="apply-modal-title">
                    {productLabel}
                  </h2>
                </div>
                <button
                  type="button"
                  className="apply-modal-close"
                  aria-label="Close application modal"
                  onClick={closeApplyModal}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="apply-modal-body">
                <ConsultationForm
                  key={`${selectedProductId}-${openSeq}`}
                  selectedProductId={selectedProductId}
                  estimatedAmount={prefillAmount}
                  initialMessage={prefillMessage}
                  onProductChange={setSelectedProductId}
                  compact
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </ApplyModalContext.Provider>
  );
}
