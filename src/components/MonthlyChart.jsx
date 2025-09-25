import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const data = [
  { month: 'Oct', value: 55.2 },
  { month: 'Nov', value: 55.4 },
  { month: 'Dec', value: 55.5 },
  { month: 'Jan', value: 55.8 },
  { month: 'Feb', value: 56.0 },
  { month: 'Mar', value: 56.2 },
  { month: 'Apr', value: 56.4 },
  { month: 'May', value: 56.8 },
  { month: 'Jun', value: 56.9 },
  { month: 'Jul', value: 57.1 },
  { month: 'Aug', value: 57.3 },
  { month: 'Sep', value: 57.6 }
];

const cardStyle = {
  background: '#ffffff',
  border: '1px solid #cbd5e1',
  borderRadius: '12px',
  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
  padding: '24px',
  width: '100%',
  height: '100%',
  boxSizing: 'border-box'
};

const headingStyle = {
  margin: 0,
  fontSize: '24px',
  fontWeight: 800,
  color: '#0f172a'
};

const subTextStyle = {
  marginTop: '8px',
  marginBottom: '24px',
  color: '#475569',
  fontSize: '14px'
};

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#ffffff', padding: 12, border: '1px solid #cbd5e1', borderRadius: 8, boxShadow: '0 6px 16px rgba(0,0,0,0.08)' }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#0f172a' }}>{`${label} 2024`}</p>
        <p style={{ margin: 0, marginTop: 4, fontSize: 12, color: '#1d4ed8', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}>
          {`${Number(payload[0].value).toFixed(1)}M`}
        </p>
      </div>
    );
  }
  return null;
}

const MonthlyChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={cardStyle}
    >
      <div style={{ marginBottom: 16 }}>
        <h2 style={headingStyle}>Google Virtual Tour Views</h2>
        <p style={subTextStyle}>View count since 2024 (in millions)</p>
      </div>

      <div style={{ width: '100%', height: 'calc(100% - 110px)' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" strokeOpacity={0.5} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748b' }}
              dy={10}
            />
            <YAxis
              domain={[50, 58]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickFormatter={(value) => `${value}M`}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(6, 182, 212, 0.08)' }} />
            <Bar
              dataKey="value"
              fill="#1d4ed8"
              radius={[6, 6, 0, 0]}
              animationDuration={1200}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #cbd5e1' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, textAlign: 'center' }}>
          <div>
            <p style={{ margin: 0, fontSize: 10, color: '#475569', textTransform: 'uppercase', letterSpacing: 1 }}>Peak</p>
            <p style={{ margin: 0, marginTop: 4, fontSize: 18, fontWeight: 700, color: '#0f172a' }}>59.1M</p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 10, color: '#475569', textTransform: 'uppercase', letterSpacing: 1 }}>Low</p>
            <p style={{ margin: 0, marginTop: 4, fontSize: 18, fontWeight: 700, color: '#0f172a' }}>47.2M</p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 10, color: '#475569', textTransform: 'uppercase', letterSpacing: 1 }}>Average</p>
            <p style={{ margin: 0, marginTop: 4, fontSize: 18, fontWeight: 700, color: '#0f172a' }}>53.3M</p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 10, color: '#475569', textTransform: 'uppercase', letterSpacing: 1 }}>Growth</p>
            <p style={{ margin: 0, marginTop: 4, fontSize: 18, fontWeight: 700, color: '#06b6d4' }}>+19.3%</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MonthlyChart;


