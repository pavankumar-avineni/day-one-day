import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts"

function WorkoutChart({ data }) {

  return (

    <ResponsiveContainer width="100%" height={300}>

      <LineChart data={data}>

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

    </ResponsiveContainer>

  )

}

export default WorkoutChart