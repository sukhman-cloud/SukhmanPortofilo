// App icon: a light "S" on a dark tile. Used for favicon, Apple icon and PWA icons.
export function IconArt({ size, padded = false }: { size: number; padded?: boolean }) {
  const letter = padded ? size * 0.42 : size * 0.58;
  return (
    <div
      style={{
        width: size,
        height: size,
        background: "#1c1917",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#e9dcc8",
        fontSize: letter,
        fontWeight: 500,
        letterSpacing: "-0.02em",
      }}
    >
      S
    </div>
  );
}
