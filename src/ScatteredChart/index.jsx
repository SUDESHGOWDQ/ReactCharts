import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const data = [
  { x: 10, y: 200 },
  { x: 30, y: 400 },
  { x: 50, y: 600 },
  { x: 70, y: 800 },
  { x: 90, y: 1000 },
];

export default function SimpleScatterChart() {
  return (
	<ScatterChart width={600} height={400} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
	  <CartesianGrid />
	  <XAxis type="number" dataKey="x" name="X Value" />
	  <YAxis type="number" dataKey="y" name="Y Value" />
	  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
	  <Legend />
	  <Scatter name="Points" data={data} fill="#8884d8" />
	</ScatterChart>
  );
}
