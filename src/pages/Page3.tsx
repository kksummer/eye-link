import ReactECharts from "echarts-for-react";
import "./PageChart.css";
import "./Page3.css";

// 用户增长趋势 (折线图)
const growthOption = {
  tooltip: { trigger: "axis" },
  grid: { top: "5%", bottom: "5%", left: "10%", right: "5%" },
  xAxis: {
    type: "category",
    data: ["9月", "10月", "11月", "12月"],
    axisLabel: { color: "#ccc", fontSize: 10 },
    axisLine: { lineStyle: { color: "#444" } },
  },
  yAxis: {
    type: "value",
    axisLabel: { color: "#ccc", fontSize: 10 },
    splitLine: { lineStyle: { color: "#333" } },
  },
  series: [
    {
      name: "设备接入量",
      type: "line",
      smooth: true,
      data: [10, 59, 187, 460],
      itemStyle: { color: "#00c6ff" },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(0, 198, 255, 0.5)" },
            { offset: 1, color: "rgba(0, 198, 255, 0)" },
          ],
        },
      },
    },
  ],
};

// 竞对总接入数量 (柱状图)
const competitorOption = {
  tooltip: {
    trigger: "axis",
    axisPointer: { type: "shadow" },
  },
  grid: { top: "5%", bottom: "5%", left: "5%", right: "15%" },
  xAxis: {
    type: "value",
    axisLabel: { color: "#ccc", fontSize: 10 },
    splitLine: { lineStyle: { color: "#333" } },
  },
  yAxis: {
    type: "category",
    data: ["联通", "广电", "移动", "电信"],
    axisLabel: { color: "#fff", fontSize: 12 },
    axisLine: { lineStyle: { color: "#444" } },
  },
  series: [
    {
      name: "接入数量",
      type: "bar",
      data: [
        { value: 276, itemStyle: { color: "#06b6d4" } },
        { value: 1028, itemStyle: { color: "#8b5cf6" } },
        { value: 4012, itemStyle: { color: "#f59e0b" } },
        {
          value: 10794,
          itemStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: "#00c6ff" },
                { offset: 1, color: "#0072ff" },
              ],
            },
          },
          label: {
            show: true,
            position: "right",
            color: "#00c6ff",
            fontSize: 14,
            fontWeight: "bold",
          },
        },
      ],
      barWidth: "50%",
    },
  ],
};

export default function Page3() {
  const chartStyle = { height: "100%", width: "100%" };

  return (
    <div className="slide-content page-chart-container">
      <h2 className="page-title">蒲江县设备接入规模持续增长</h2>
      <div className="text-section page3-text-section">
        <p>
          设备接入量呈现<span className="highlight">指数级增长</span>
          ，12月随着"一键食安"项目顺利推进，单月新增接入设备数突破
          <span className="highlight">400台</span>。
        </p>
      </div>
      <div className="chart-container page3-chart-container">
        <ReactECharts option={growthOption} style={chartStyle} />
      </div>

      <h2 className="page-title" style={{ marginTop: "10px" }}>
        全市各运营商总接入数量
      </h2>
      <div className="text-section page3-text-section">
        <p>
          电信以<span className="highlight">10,794台</span>
          设备接入量遥遥领先，占据市场主导地位，接入数量是第二名的
          <span className="highlight">2.7倍</span>。
        </p>
      </div>
      <div className="chart-container page3-chart-container">
        <ReactECharts option={competitorOption} style={chartStyle} />
      </div>

      {/* <div className="scroll-tip">上滑继续</div> */}
    </div>
  );
}
