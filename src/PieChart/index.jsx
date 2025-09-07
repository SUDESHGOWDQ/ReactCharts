import React from 'react';
import { PieChart, Pie, Tooltip, Cell, Legend } from 'recharts';

const data = [
  { name: 'Math', value: 40 },
  { name: 'English', value: 30 },
  { name: 'Science', value: 30 },
  { name: 'History', value: 20 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function SimplePieChart() {
  return (
	<PieChart width={400} height={400}>
	  <Pie
		data={data}
		cx="50%"
		cy="50%"
		outerRadius={120}
		fill="#8884d8"
		dataKey="value"
		label
	  >
		{data.map((entry, index) => (
		  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>
		))}
	  </Pie>
	  <Tooltip />
	  <Legend />
	</PieChart>
  );
}
