import ReactECharts from "echarts-for-react";
import "./PageChart.css";
import "./Page6.css";

// AI闭环效果 - 环比减少告警次数 (折线图)
const reductionTrendOption = {
  tooltip: {
    trigger: "axis",
    formatter: "{b}<br/>{a}: {c}次 (↓{c})",
  },
  legend: {
    data: ["告警次数环比减少"],
    top: "0%",
    textStyle: { color: "#fff", fontSize: 12 },
  },
  grid: { top: "25%", bottom: "5%", left: "15%", right: "5%" },
  xAxis: {
    type: "category",
    data: ["9月", "10月", "11月", "12月"],
    axisLabel: { color: "#ccc", fontSize: 10 },
    axisLine: { lineStyle: { color: "#444" } },
  },
  yAxis: {
    type: "value",
    name: "减少次数",
    nameTextStyle: { color: "#ccc", fontSize: 10 },
    axisLabel: {
      color: "#ccc",
      fontSize: 10,
      formatter: "{value}",
    },
    splitLine: { lineStyle: { color: "#333" } },
  },
  series: [
    {
      name: "告警次数环比减少",
      type: "line",
      smooth: true,
      data: [0, 15, 46, 58],
      itemStyle: { color: "#10b981" },
      lineStyle: { width: 3 },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(16, 185, 129, 0.4)" },
            { offset: 1, color: "rgba(16, 185, 129, 0)" },
          ],
        },
      },
      markPoint: {
        data: [
          {
            type: "max",
            name: "最大值",
            label: { color: "#fff", fontSize: 11 },
          },
        ],
        itemStyle: { color: "#10b981" },
      },
    },
  ],
};

// 违规行为改善对比 (分组柱状图)
const improvementComparisonOption = {
  tooltip: {
    trigger: "axis",
    axisPointer: { type: "shadow" },
  },
  legend: {
    data: ["11月（AI介入前）", "12月（AI介入后）"],
    top: "5%",
    textStyle: { color: "#fff", fontSize: 11 },
  },
  grid: { top: "20%", bottom: "10%", left: "0%", right: "0%" },
  xAxis: {
    type: "category",
    data: ["未戴工作帽", "未戴口罩", "未盖垃圾桶", "未穿工作服", "吸烟"],
    axisLabel: { color: "#ccc", fontSize: 12, interval: 0, rotate: 0 },
    axisLine: { lineStyle: { color: "#444" } },
  },
  yAxis: {
    type: "value",
    name: "违规次数",
    nameTextStyle: { color: "#ccc", fontSize: 10 },
    axisLabel: { color: "#ccc", fontSize: 10 },
    splitLine: { lineStyle: { color: "#333" } },
  },
  series: [
    {
      name: "11月（AI介入前）",
      type: "bar",
      barWidth: "40%",
      data: [184, 120, 45, 38, 25],
      itemStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "#3b82f6" },
            { offset: 1, color: "#1d4ed8" },
          ],
        },
      },
    },
    {
      name: "12月（AI介入后）",
      type: "bar",
      barWidth: "40%",
      data: [156, 68, 18, 12, 5],
      itemStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "#10b981" },
            { offset: 1, color: "#059669" },
          ],
        },
      },
    },
  ],
};

export default function Page6() {
  const chartStyle = { height: "100%", width: "100%" };

  return (
    <div className="slide-content page-chart-container">
      <h2 className="page-title">AI闭环效果</h2>
      <div className="text-section">
        <p>
          通过AI智能检测和闭环管理，违规告警次数
          <span className="highlight">环比持续下降</span>， 12月较11月减少
          <span className="highlight">8次</span>， 改善效果显著。
        </p>
      </div>
      <div className="chart-container page6-chart-container">
        <ReactECharts option={reductionTrendOption} style={chartStyle} />
      </div>

      <h2 className="page-title page6-second-title">违规行为改善对比</h2>
      <div className="text-section">
        <p>
          AI介入后各类违规行为显著减少，
          <span className="highlight">未穿工作服</span>和
          <span className="highlight">吸烟</span>
          改善最为明显，降幅超过<span className="highlight">68%</span>。
        </p>
      </div>
      <div className="chart-container page6-comparison-container">
        <ReactECharts option={improvementComparisonOption} style={chartStyle} />
      </div>

      {/* <div className="scroll-tip">上滑继续</div> */}
    </div>
  );
}
