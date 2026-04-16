export function PlaceholderPanel({ title, children }) {
    return (
        <section style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
            <h2 style={{ marginTop: 0 }}>{title}</h2>
            <div>{children}</div>
        </section>
    );
}