import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Sumanthh', math: 85, english: 78, science: 92, total: 255 },
  { name: 'Santhosh', math: 90, english: 88, science: 80, total: 258 },
  { name: 'Rameshath', math: 70, english: 85, science: 75, total: 230 },
  { name: 'Ashokaath', math: 60, english: 70, science: 65, total: 195 },
  { name: 'Koushikth', math: 95, english: 92, science: 90, total: 277 },
];

 function StackedMarksChart() {
  return (
	<BarChart width={700} height={400} data={data} >
	  <CartesianGrid strokeDasharray="3 3" />
	  <XAxis dataKey="name" />
	  <YAxis />
	  <Tooltip />
	  <Legend />
	  <Bar dataKey="math" stackId="a" fill="#8884d8" />
	  <Bar dataKey="english" stackId="a" fill="#82ca9d" />
	  <Bar dataKey="science" stackId="a" fill="#ffc658" />
	</BarChart>
  );
}

export default StackedMarksChart;