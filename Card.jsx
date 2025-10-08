
export default function Card({ title, description }) {
    return (
        <div style={{ border: "Ipx solid #ddd", margin: "10px", padding: "10px" }}>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
    );
}