// File: components/home/FinalProductStage.tsx
"use client";

import { useState } from "react";

export default function FinalProductStage() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="final-stage">
      <div className="final-stage-grid" />
      <div className="final-scan" />
      <div className="final-ring r1" />
      <div className="final-ring r2" />
      <div className="final-ring r3" />
      <div className="final-fire-floor" />

      <div className="final-chip c1">
        <b>Certified</b>
        <small>Fire Systems</small>
      </div>

      <div className="final-chip c2">
        <b>Industrial</b>
        <small>Protection</small>
      </div>

      <div className="final-chip c3">
        <b>Fire-ready protection hardware</b>
        <small>Real product visual slot</small>
      </div>

      <div className="final-product-wrap">
        {!imageFailed ? (
          <img
            src="/images/fire-extinguisher.svg"
            alt="Halon Group fire extinguisher"
            onError={() => setImageFailed(true)}
            className="final-product-image"
          />
        ) : (
          <div className="final-product-fallback">
            <div>
              <strong>ضع صورة الطفاية هنا</strong>
              <span>
                public/images/fire-extinguisher.svg
                <br />
                الأفضل PNG بخلفية شفافة.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
