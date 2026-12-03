"use client";

import { PrinterIcon } from "./icons";

export default function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white hover:shadow-lg"
    >
      <PrinterIcon className="h-5 w-5" />
      {label}
    </button>
  );
}
