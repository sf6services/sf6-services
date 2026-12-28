"use client";

import { useState } from "react";
import { Download } from "lucide-react";

interface BrochureDownloadButtonProps {
  model: string;
  brochureUrl?: string;
  brochureFileName?: string;
}

const secondaryButtonClass =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[#BA0C2F] bg-white px-7 py-[15px] text-[14px] font-semibold leading-[20px] text-[#BA0C2F] transition hover:border-[#6D1321] hover:bg-[#6D1321] hover:text-white";

export function BrochureDownloadButton({
  model,
  brochureUrl,
  brochureFileName,
}: BrochureDownloadButtonProps) {
  const [showPendingNotice, setShowPendingNotice] = useState(false);

  if (brochureUrl) {
    return (
      <a
        href={brochureUrl}
        download={brochureFileName || true}
        className={secondaryButtonClass}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Download data sheet</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPendingNotice((prev) => !prev)}
        className={secondaryButtonClass}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Download data sheet</span>
      </button>
      {showPendingNotice && (
        <p
          role="status"
          className="basis-full text-[12px] leading-[18px] text-[#625D5E]"
        >
          {model} data sheet PDF will be available for download here once uploaded.
        </p>
      )}
    </>
  );
}
