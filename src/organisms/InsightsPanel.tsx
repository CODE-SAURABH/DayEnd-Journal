import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartCard } from '../molecules/ChartCard'

export function InsightsPanel({
  title,
  data,
  dataKey,
  stroke,
}: {
  title: string
  data: Array<Record<string, number | string>>
  dataKey: string
  stroke: string
}) {
  return (
    <ChartCard title={title}>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
            <XAxis dataKey="label" stroke="var(--muted)" fontSize={12} />
            <YAxis stroke="var(--muted)" fontSize={12} />
            <Tooltip
              contentStyle={{
                background: 'var(--surface)',
                color: 'var(--text)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
              }}
            />
            <Line
              dataKey={dataKey}
              type="monotone"
              stroke={stroke}
              strokeWidth={3}
              dot={{ fill: stroke, r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}
