import ReactECharts from "echarts-for-react";
import "./PageChart.css";
import "./Page4.css";

// 巡检替代方式 (漏斗图 - 去除具体数次)
const inspectionMethodOption = {
  tooltip: {
    trigger: "item",
    formatter: "{b}",
  },
  legend: {
    show: false, // 隐藏图例
  },
  series: [
    {
      name: "巡检方式",
      type: "funnel",
      left: "10%",
      top: "5%",
      bottom: "5%",
      width: "80%",
      min: 0,
      max: 100,
      minSize: "20%",
      maxSize: "100%",
      sort: "descending",
      gap: 2,
      label: {
        show: true,
        position: "inside",
        formatter: "{b}",
        color: "#fff",
        fontSize: 14,
        fontWeight: "bold",
      },
      labelLine: {
        show: false,
      },
      itemStyle: {
        borderColor: "#0f172a",
        borderWidth: 2,
      },
      emphasis: {
        label: {
          fontSize: 16,
        },
      },
      data: [
        {
          value: 100,
          name: "AI预警",
          itemStyle: { color: "#ef4444" },
        },
        {
          value: 92,
          name: "整改下发",
          itemStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "#f59e0b" },
                { offset: 1, color: "#eab308" },
              ],
            },
          },
        },
        {
          value: 87,
          name: "闭环完成",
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
    },
  ],
};

// AI巡检趋势 (折线图 - 三条线)
const inspectionTrendOption = {
  tooltip: {
    trigger: "axis",
  },
  legend: {
    data: ["AI预警次数", "整改下发次数", "闭环处理次数"],
    top: "5%",
    textStyle: { color: "#fff", fontSize: 11 },
  },
  grid: { top: "20%", bottom: "5%", left: "10%", right: "5%" },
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
      name: "AI预警次数",
      type: "line",
      smooth: true,
      data: [46, 122, 184, 206],
      itemStyle: { color: "#ef4444" },
      lineStyle: { width: 3 },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(239, 68, 68, 0.3)" },
            { offset: 1, color: "rgba(239, 68, 68, 0)" },
          ],
        },
      },
    },
    {
      name: "整改下发次数",
      type: "line",
      smooth: true,
      data: [22, 30, 45, 60],
      itemStyle: { color: "#f59e0b" },
      lineStyle: { width: 3 },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(245, 158, 11, 0.3)" },
            { offset: 1, color: "rgba(245, 158, 11, 0)" },
          ],
        },
      },
    },
    {
      name: "闭环处理次数",
      type: "line",
      smooth: true,
      data: [2, 6, 10, 14],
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
            { offset: 0, color: "rgba(16, 185, 129, 0.3)" },
            { offset: 1, color: "rgba(16, 185, 129, 0)" },
          ],
        },
      },
    },
  ],
};

export default function Page4() {
  const chartStyle = { height: "100%", width: "100%" };

  return (
    <div className="slide-content page-chart-container">
      <h2 className="page-title">巡检替代方式</h2>
      <div className="text-section">
        <p>
          AI智能巡检有效替代人工，实现从预警到闭环的
          <span className="highlight">全流程自动化</span>管理，
          大幅提升监管效率，实现<span className="highlight">7×24小时</span>
          全时段智能监控。
        </p>
      </div>
      <div className="chart-container page4-funnel-container">
        <ReactECharts option={inspectionMethodOption} style={chartStyle} />
      </div>

      <h2 className="page-title page4-second-title">AI巡检趋势</h2>
      <div className="text-section">
        <p>
          AI巡检数据呈现<span className="highlight">快速增长</span>态势，
          12月单日预警达<span className="highlight">156次</span>， 闭环率
          <span className="highlight">持续增长</span>。
        </p>
      </div>
      <div className="chart-container page4-trend-container">
        <ReactECharts option={inspectionTrendOption} style={chartStyle} />
      </div>

      {/* <div className="scroll-tip">上滑继续</div> */}
    </div>
  );
}
