import { useMemo } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useInteractions } from '../context/InteractionContext.jsx';
import { countInteractionsByType } from '../utils/interactionAnalytics.js';
import './StatsPage.css';

const chartTypes = [
  { type: 'call', label: 'Call', color: '#244d3f' },
  { type: 'text', label: 'Text', color: '#7938ef' },
  { type: 'video', label: 'Video', color: '#39a06e' },
];

export default function StatsPage() {
  const { interactions } = useInteractions();
  const counts = useMemo(() => countInteractionsByType(interactions), [interactions]);
  const chartData = chartTypes.map(({ type, label }) => ({ name: label, value: counts[type] }));
  const totalInteractions = chartData.reduce((total, item) => total + item.value, 0);

  return (
    <section className="stats-page" aria-labelledby="stats-title">
      <h1 className="stats-page__title" id="stats-title">Friendship Analytics</h1>

      <section className="stats-chart" aria-labelledby="stats-chart-title">
        <h2 className="stats-chart__title" id="stats-chart-title">By Interaction Type</h2>

        {totalInteractions > 0 ? (
          <>
            <div className="stats-chart__plot" role="img" aria-label={`Interaction totals: ${chartData.map(({ name, value }) => `${name}: ${value}`).join(', ')}`}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="44%"
                    outerRadius="67%"
                    paddingAngle={2}
                    cornerRadius={4}
                    stroke="var(--color-surface)"
                    strokeWidth={3}
                  >
                    {chartData.map((item, index) => (
                      <Cell key={item.name} fill={chartTypes[index].color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [`${value} ${Number(value) === 1 ? 'interaction' : 'interactions'}`, name]}
                    contentStyle={{ border: '1px solid #e9e9e9', borderRadius: '8px', boxShadow: '0 4px 14px rgb(16 23 39 / 10%)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="stats-chart__legend" aria-label="Interaction counts">
              {chartTypes.map(({ type, label, color }) => (
                <li className="stats-chart__legend-item" key={type}>
                  <span className="stats-chart__legend-dot" style={{ backgroundColor: color }} aria-hidden="true" />
                  <span>{label}</span>
                  <strong>{counts[type]}</strong>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="stats-chart__empty" role="status">
            <span className="stats-chart__empty-mark" aria-hidden="true">◌</span>
            <p>No interactions to analyze yet.</p>
            <span>Use Quick Check-In on a friend’s page to start your chart.</span>
          </div>
        )}
      </section>
    </section>
  );
}
