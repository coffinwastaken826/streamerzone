const stats = [
  { value: '25,000+', label: 'Live Channels' },
  { value: '60,000+', label: 'Films & Series' },
  { value: '4K / 8K', label: 'Ultra HD Quality' },
  { value: '100+', label: 'Countries Covered' },
];

export default function StatsBand() {
  return (
    <div className="stats">
      {stats.map((stat) => (
        <div key={stat.label} className="stat">
          <b>{stat.value}</b>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
