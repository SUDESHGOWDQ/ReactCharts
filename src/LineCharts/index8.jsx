import React from 'react'
import {LineChart,Line,XAxis,YAxis,Legend,Tooltip,CartesianGrid} from 'recharts'

const index = () => {
	const data = [
  { name: 'Page A', uv: 400, pv: 2400, amt: 2400 },
  { name: 'Page B', uv: 300, pv: 4567, amt: 2400 },
  { name: 'Page C', uv: 200, pv: 1398, amt: 2210 },
  { name: 'Page D', uv: 278, pv: 3908, amt: 650 },
  { name: 'Page E', uv: 189, pv: 4800, amt: 581 },
  { name: 'Page F', uv: 239, pv: 3800, amt: 500 },
  { name: 'Page G', uv: 349, pv: 4300, amt: 2100 },
  { name: 'Page H', uv: 300, pv: 2400, amt: 2400 },
  { name: 'Page I', uv: 200, pv: 3200, amt: 2000 },
  { name: 'Page J', uv: 400, pv: 4000, amt: 2600 }
]

	
  return (
	<div>
		<h1>Line Chart MonotoneX type</h1>
	<LineChart width={500} height={400} data={data}>
		<CartesianGrid/>
		<Line type='monotoneX' dataKey='amt'   stroke='blue'/>
		<XAxis dataKey='uv' stroke='red'/>
		<Tooltip/>
		<Legend/>
		<YAxis/>
	</LineChart>
	</div>
  )
}

export default index