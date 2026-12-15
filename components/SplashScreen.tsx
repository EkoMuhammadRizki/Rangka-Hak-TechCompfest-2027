const LEMBAR = [
  "kos-gusur",
  "phk-sepihak",
  "order-online",
  "hutang-teman",
  "kerja-tak-dibayar",
];

/**
 * Berjalan sebelum halaman dilukis, jadi kunjungan berikutnya tidak berkedip.
 * Mode darurat selalu dilewati agar bantuannya langsung terbaca.
 */
const SKRIP = `(function(){var h=document.documentElement;function s(){h.dataset.splash="lewati"}
try{if(location.pathname.indexOf("/darurat")===0||sessionStorage.getItem("rangka-hak:splash")){s();return}
sessionStorage.setItem("rangka-hak:splash","1")}catch(e){}
h.dataset.splash="main";setTimeout(s,2400);
addEventListener("pointerdown",s,{once:true});addEventListener("keydown",s,{once:true})})()`;

/** Pembuka sekali per sesi. Animasinya murni CSS supaya tidak menunggu React. */
export function SplashScreen() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKRIP }} />
      <div aria-hidden="true" className="splash no-print">
        <div className="splash-alas tema-amber">
          <svg viewBox="0 0 22 24" fill="none" className="splash-logo">
            <path
              pathLength={1}
              className="splash-garis"
              d="M3 22V3h8.5a5.5 5.5 0 0 1 0 11H3"
              stroke="rgb(var(--ink))"
            />
            <path
              pathLength={1}
              className="splash-garis splash-kaki"
              d="m10.5 14 6 6"
              stroke="rgb(var(--accent))"
            />
            <circle
              className="splash-titik"
              cx="18"
              cy="21"
              r="2.6"
              fill="rgb(var(--accent))"
            />
          </svg>
          <p className="splash-nama">
            <span>Rangka Hak</span>
          </p>
        </div>
        <div className="splash-lembar">
          {LEMBAR.map((tema, i) => (
            <div
              key={tema}
              className={`tema-${tema}`}
              style={{ animationDelay: `${1.05 + i * 0.07}s` }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
