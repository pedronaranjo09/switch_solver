export default function Card({
  children,
  title
}) {
  return (
    <div
      style={{
        background: "#111827",
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        border:
          "1px solid #1f2937"
      }}
    >
      {title && (
        <h3
          style={{
            marginBottom: 15
          }}
        >
          {title}
        </h3>
      )}

      {children}
    </div>
  )
}