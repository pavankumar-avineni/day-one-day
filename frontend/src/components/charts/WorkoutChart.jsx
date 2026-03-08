import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

const data = [
  { day: "Mon", duration: 30 },
  { day: "Tue", duration: 45 },
  { day: "Wed", duration: 20 },
  { day: "Thu", duration: 50 },
  { day: "Fri", duration: 35 },
]

function WorkoutChart() {

  return (

    <LineChart
      width={600}
      height={300}
      data={data}
    >

      <XAxis dataKey="day" />

      <YAxis />

      <Tooltip />

      <CartesianGrid stroke="#ccc" />

      <Line
        type="monotone"
        dataKey="duration"
        stroke="#8884d8"
      />

    </LineChart>

  )

}

export default WorkoutChart