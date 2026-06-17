import "./Brands.css";

type BrandEntry = {
  name: string;
  src: string;
  width: number;
  height: number;
  /** White logo on black/dark raster background */
  invert?: boolean;
};

const BRANDS: BrandEntry[] = [
  { name: "iFarmer", src: "/assets/brands/iframer.svg", width: 156, height: 48 },
  {
    name: "Rupali Bank",
    src: "/assets/brands/rupali_bank.png",
    width: 220,
    height: 64,
    invert: true,
  },
  { name: "SkilledIn Green", src: "/assets/brands/skilled-in.svg", width: 180, height: 48 },
  { name: "Renata PLC", src: "/assets/brands/renata.svg", width: 160, height: 40 },
  { name: "Grand Palace", src: "/assets/brands/grand-palace.svg", width: 160, height: 48 },
  { name: "Roxy Paints", src: "/assets/brands/roxy-paints.svg", width: 150, height: 48 },
  { name: "Dekko", src: "/assets/brands/dekko.svg", width: 140, height: 48 },
  { name: "aamarPay", src: "/assets/brands/aamarpay.svg", width: 150, height: 48 },
];

function BrandLogo({ brand }: { brand: BrandEntry }) {
  return (
    <img
      src={brand.src}
      alt={`${brand.name} logo`}
      className={[
        "home-brands__logo",
        brand.invert ? "home-brands__logo--invert" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      width={brand.width}
      height={brand.height}
      loading="lazy"
      decoding="async"
    />
  );
}

function BrandMarqueeSet({
  prefix,
  ariaHidden,
}: {
  prefix: string;
  ariaHidden?: boolean;
}) {
  return (
    <div className="home-brands__set" aria-hidden={ariaHidden}>
      {BRANDS.map((brand) => (
        <BrandLogo key={`${prefix}-${brand.name}`} brand={brand} />
      ))}
    </div>
  );
}

export function Brands() {
  return (
    <section id="brands" className="section home-brands">
      <div className="section-inner">
        <div className="home-brands__header fade">
          <div className="home-brands__eyebrow">Organizations we secure</div>
          <h2 className="home-brands__title">Brands who have trusted us</h2>
          <p className="home-brands__sub">
            Industry leaders rely on Athena to protect critical assets and streamline
            security operations across their stack.
          </p>
        </div>
      </div>

      <div className="home-brands__marquee fade">
        <div className="home-brands__track">
          <BrandMarqueeSet prefix="brand-a" />
          <BrandMarqueeSet prefix="brand-b" ariaHidden />
          <BrandMarqueeSet prefix="brand-c" ariaHidden />
        </div>
      </div>
    </section>
  );
}
