export function MarqueeStrip() {
  const items = [
    "✦ PURE SILK BANARASI",
    "✦ HANDWOVEN COTTON",
    "✦ AUTHENTIC ZARI WORK",
    "✦ KANKARBAGH PATNA",
    "✦ FREE CUSTOMIZATION",
    "✦ BULK ORDER WELCOME",
    "✦ KANCHIPURAM SILK",
    "✦ TANT COTTON",
    "✦ CHANDERI SILK",
    "✦ KANTHA STITCH",
  ];

  const content = [...items, ...items];

  return (
    <div
      id="marquee"
      style={{
        background: "#6B1A1A",
        overflow: "hidden",
        padding: "14px 0",
        position: "relative",
        borderTop: "1px solid rgba(200,150,62,0.2)",
        borderBottom: "1px solid rgba(200,150,62,0.2)",
      }}
    >
      <div
        className="animate-marquee"
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          willChange: "transform",
        }}
      >
        {content.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.72rem",
              fontWeight: 500,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#E8BE6A",
              padding: "0 40px",
              flexShrink: 0,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
