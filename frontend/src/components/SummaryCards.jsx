
function SummaryCards({ results }) {
  const cards = [
    {
      title: "Total Requirements",
      value: results?.requirements?.length || 0,
      icon: "📋",
    },
    {
      title: "Ambiguities",
      value: results?.ambiguities?.length || 0,
      icon: "⚠️",
    },
    {
      title: "Missing Information",
      value: results?.missing_information?.length || 0,
      icon: "🔍",
    },
    {
      title: "Potential Risks",
      value: results?.risks?.length || 0,
      icon: "🛡️",
    },
    {
      title: "Clarification Questions",
      value: results?.questions?.length || 0,
      icon: "❓",
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div className="summary-card" key={card.title}>
          <span>{card.icon}</span>
          <p>{card.title}</p>
          <h2>{card.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
