'use client';

import React from 'react';
import { GeneralLedger } from './GeneralLedger';
import { Invoices } from './Invoices';
import { InvoiceDetail } from './InvoiceDetail';
import { FinanceOverview } from './FinanceOverview';
import { useFinance } from '../hooks/useFinance';

/**
 * Finance Module - Root container for all finance sub-modules.
 * Handles sub-tab routing between GL, Invoices, Payments, etc.
 */
export function FinanceModule() {
  const finance = useFinance();

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {finance.financeSubTab === 'general-ledger' ? (
        <GeneralLedger
          glTab={finance.glTab}
          setGlTab={finance.setGlTab}
          isNewEntryOpen={finance.isNewEntryOpen}
          setIsNewEntryOpen={finance.setIsNewEntryOpen}
        />
      ) : finance.financeSubTab === 'invoices' ? (
        finance.selectedInvoice ? (
          <InvoiceDetail
            invoiceId={finance.selectedInvoice}
            onBack={() => finance.setSelectedInvoice(null)}
          />
        ) : (
          <Invoices
            invoiceTab={finance.invoiceTab}
            setInvoiceTab={finance.setInvoiceTab}
            onSelectInvoice={finance.setSelectedInvoice}
            isNewInvoiceOpen={finance.isNewInvoiceOpen}
            setIsNewInvoiceOpen={finance.setIsNewInvoiceOpen}
          />
        )
      ) : (
        <FinanceOverview />
      )}
    </div>
  );
}
