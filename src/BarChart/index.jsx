import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,Label}from 'recharts';

const data = [
  { name: 'Sumanth', math: 85, english: 78, science: 92, total: 255 },
  { name: 'Santhosh', math: 90, english: 88, science: 80, total: 258 },
  { name: 'Ramesha', math: 70, english: 85, science: 75, total: 230 },
  { name: 'Ashokaa', math: 60, english: 70, science: 65, total: 195 },
  { name: 'Koushik', math: 95, english: 92, science: 90, total: 277 },
];


export default function index(){
  return (
    <BarChart width={700} height={350} data={data} >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="math" fill="#8884d8" />
      <Bar dataKey="english" fill="#82ca9d" />
      <Bar dataKey="science" fill="#ffc658" />
      <Bar dataKey="total" fill="#ff8042" />
    </BarChart>
  );
}
