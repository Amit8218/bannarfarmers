import React from "react";
import { DEFAULT_STORE_SETTINGS } from "../../utils/security";

function renderTwoToneWordmark(rawName, isDark, textColor) {
  const match = rawName.match(/^(\s*bannar)([\s\n]*farmers.*)$/is);
  if (match) {
    const [, firstPart, secondPart] = match;
    const firstColor = isDark ? "text-[#86EFAC]" : "text-[#2D5A27]";
    const secondColor = isDark ? "text-[#FACC15]" : "text-[#E6B422]";
    return (
      <>
        <span className={firstColor}>{firstPart}</span>
        <span className={secondColor}>{secondPart}</span>
      </>
    );
  }
  return <span className={textColor}>{rawName}</span>;
}

/**
 * Shared brand logo + wordmark renderer used across Navbar, Mobile Drawer, Footer,
 * and Admin Branding Live Previews. Renders Bannar in green and Farmers in yellow,
 * while still supporting custom multi-line branding from Store Settings.
 */
export default function BrandWordmark({
  brandName = DEFAULT_STORE_SETTINGS.brandName,
  brandSubtitle = DEFAULT_STORE_SETTINGS.brandSubtitle,
  logoUrl = DEFAULT_STORE_SETTINGS.logoUrl,
  variant = "header",
}) {
  const rawName = (brandName || DEFAULT_STORE_SETTINGS.brandName).replace(/\r\n?/g, "\n");
  const lines = rawName.split("\n");
  const lineCount = lines.length;
  const maxLineLen = Math.max(...lines.map((l) => l.trim().length), 0);
  const inlineAlt = rawName.replace(/\s+/g, " ").trim() || "Brand Logo";
  const isBannarTwoTone = /^\s*bannar[\s\n]*farmers/i.test(rawName);

  const isDark = variant === "footer" || variant === "previewDark";
  const isCompact = variant === "drawer" || variant === "previewLight" || variant === "previewDark";

  let nameClasses = "";
  if (isBannarTwoTone) {
    if (variant === "header") {
      nameClasses = "font-sans font-bold tracking-tight text-xl sm:text-2xl lg:text-[28px] leading-none";
    } else if (variant === "footer") {
      nameClasses = "font-sans font-bold tracking-tight text-xl sm:text-2xl leading-none";
    } else {
      nameClasses = "font-sans font-bold tracking-tight text-lg sm:text-xl leading-none";
    }
  } else if (variant === "header") {
    if (lineCount >= 3) {
      nameClasses = "font-serif font-normal text-[15px] sm:text-xl lg:text-2xl tracking-[0.09em] sm:tracking-[0.12em] leading-[1.12]";
    } else if (lineCount === 2) {
      nameClasses = "font-serif font-normal text-base sm:text-2xl lg:text-[26px] tracking-[0.09em] sm:tracking-[0.14em] leading-[1.15]";
    } else if (maxLineLen > 9) {
      nameClasses = "font-serif font-normal text-base sm:text-2xl lg:text-3xl tracking-[0.08em] sm:tracking-[0.14em] leading-tight";
    } else {
      nameClasses = "font-serif font-normal text-xl sm:text-3xl lg:text-4xl tracking-[0.16em] sm:tracking-[0.22em] leading-none";
    }
  } else if (variant === "footer") {
    if (lineCount >= 3) {
      nameClasses = "font-serif font-normal text-sm sm:text-lg tracking-[0.08em] leading-[1.15]";
    } else if (lineCount === 2 || maxLineLen > 9) {
      nameClasses = "font-serif font-normal text-base sm:text-xl tracking-[0.1em] leading-tight";
    } else {
      nameClasses = "font-serif font-normal text-xl sm:text-2xl tracking-[0.16em] leading-none";
    }
  } else {
    if (lineCount >= 3) {
      nameClasses = "font-serif font-normal text-xs sm:text-sm tracking-[0.08em] leading-[1.15]";
    } else if (lineCount === 2 || maxLineLen > 9) {
      nameClasses = "font-serif font-normal text-sm sm:text-base tracking-[0.1em] leading-tight";
    } else {
      nameClasses = "font-serif font-normal text-lg sm:text-2xl tracking-[0.16em] leading-none";
    }
  }

  let logoClasses = "";
  if (variant === "header") {
    logoClasses =
      "h-9 sm:h-11 lg:h-12 w-auto max-w-[120px] rounded-xl object-contain shadow-sm ring-1 ring-noir-950/15 shrink-0";
  } else if (variant === "footer") {
    logoClasses =
      "h-10 sm:h-12 w-auto max-w-[120px] rounded-xl object-contain shrink-0 ring-1 ring-white/25 shadow-sm";
  } else if (isDark) {
    logoClasses =
      "h-9 sm:h-11 w-auto max-w-[110px] rounded-xl object-contain ring-1 ring-white/25 shadow-sm shrink-0";
  } else {
    logoClasses =
      "h-9 sm:h-11 w-auto max-w-[110px] rounded-xl object-contain shadow-sm ring-1 ring-noir-950/15 shrink-0";
  }

  const textColor = isDark
    ? "text-sand-50"
    : variant === "header"
    ? "text-noir-950 group-hover:text-gold-600 transition-colors"
    : "text-noir-950";

  const subtitleColor = isDark
    ? "text-gold-400"
    : variant === "header"
    ? "text-stone-500 group-hover:text-gold-600 transition-colors"
    : "text-stone-500";

  const subtitleSpacing =
    isCompact || lineCount >= 2 || maxLineLen > 9
      ? "text-[8px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.26em]"
      : "text-[8px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.38em]";

  return (
    <div className={`inline-flex items-center ${logoUrl ? "gap-2.5 sm:gap-3" : "justify-center"}`}>
      {logoUrl && <img src={logoUrl} alt={inlineAlt} className={logoClasses} />}
      <div className={logoUrl ? "text-left min-w-0" : "text-center"}>
        <span className={`whitespace-pre-wrap text-left inline-block ${nameClasses}`}>
          {renderTwoToneWordmark(rawName, isDark, textColor)}
        </span>
        {brandSubtitle && (
          <span
            className={`block whitespace-pre-wrap font-sans mt-1 ${subtitleColor} ${subtitleSpacing}`}
          >
            {brandSubtitle}
          </span>
        )}
      </div>
    </div>
  );
}
