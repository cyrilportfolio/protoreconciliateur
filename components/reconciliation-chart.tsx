
'use client';

import { ReconciliationStats } from '../contexts/reconciliation-context';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface ReconciliationChartProps {
  stats: ReconciliationStats;
}

export function ReconciliationChart({ stats }: ReconciliationChartProps) {
  const data = [
    {
      name: 'Écritures Réconciliées',
      value: stats.matchedEntries,
      color: '#10B981'
    },
    {
      name: 'Non-appariées Registre',
      value: stats.unmatchedLedger,
      color: '#EF4444'
    },
    {
      name: 'Non-appariées Banque',
      value: stats.unmatchedBank,
      color: '#F97316'
    },
    {
      name: 'Correspondances Partielles',
      value: stats.partialMatches,
      color: '#EAB308'
    }
  ];

  const COLORS = data.map(item => item.color);

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            label={({ name, percent }: any) => `${name}: ${(percent * 100).toFixed(0)}%`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value, name) => [value, name]}
            wrapperStyle={{ fontSize: 11 }}
          />
          <Legend 
            verticalAlign="top"
            wrapperStyle={{ fontSize: 11 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
