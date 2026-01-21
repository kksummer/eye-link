import ReactECharts from "echarts-for-react";
import "./PageChart.css";
import "./Page5.css";
import p1 from "../assets/p1.png"; // 工作帽
import p2 from "../assets/p2.png"; // 工作服
import p3 from "../assets/p3.png"; // 口罩
import p4 from "../assets/p4.png"; // 垃圾桶

// AI检测能力 (柱状图 - 去掉接打电话)
const aiDetectionOption = {
  tooltip: {
    trigger: "axis",
    axisPointer: { type: "shadow" },
    formatter: "{b}: {c}次",
  },
  grid: { top: "0%", bottom: "0%", left: "20%", right: "15%" },
  xAxis: {
    type: "value",
    axisLabel: { color: "#ccc", fontSize: 10 },
    splitLine: { lineStyle: { color: "#333" } },
  },
  yAxis: {
    type: "category",
    data: ["吸烟", "未穿工作服", "未盖垃圾桶", "未戴口罩", "未戴工作帽"],
    axisLabel: { color: "#fff", fontSize: 12 },
    axisLine: { lineStyle: { color: "#444" } },
  },
  series: [
    {
      name: "检测次数",
      type: "bar",
      barWidth: "60%",
      data: [
        { value: 10, itemStyle: { color: "#8b5cf6" } },
        { value: 114, itemStyle: { color: "#06b6d4" } },
        { value: 139, itemStyle: { color: "#eab308" } },
        {
          value: 842,
          itemStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: "#f59e0b" },
                { offset: 1, color: "#f97316" },
              ],
            },
          },
          label: {
            show: true,
            position: "right",
            color: "#f59e0b",
            fontSize: 12,
            fontWeight: "bold",
          },
        },
        {
          value: 1246,
          itemStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: "#ef4444" },
                { offset: 1, color: "#dc2626" },
              ],
            },
          },
          label: {
            show: true,
            position: "right",
            color: "#ef4444",
            fontSize: 12,
            fontWeight: "bold",
          },
        },
      ],
    },
  ],
};

export default function Page5() {
  const chartStyle = { height: "100%", width: "100%" };

  return (
    <div className="slide-content page-chart-container">
      <h2 className="page-title">AI检测能力</h2>
      <div className="text-section">
        <p>
          12月AI智能检测累计发现违规行为
          <span className="highlight">2,356次</span>， 其中
          <span className="highlight">未戴工作帽</span>和
          <span className="highlight">未戴口罩</span>
          问题最为突出。
        </p>
      </div>
      <div className="chart-container page5-chart-container">
        <ReactECharts option={aiDetectionOption} style={chartStyle} />
      </div>

      <h2 className="page-title page5-second-title">AI预警实例</h2>
      <div className="text-section">
        <p>
          以下为AI智能检测捕获的典型违规场景， 系统实时识别并
          <span className="highlight">自动预警</span>。
        </p>
      </div>
      <div className="page5-image-grid">
        <div className="page5-image-item">
          <div className="page5-image-placeholder">
            <img src={p1} alt="未戴工作帽" className="page5-alert-image" />
          </div>
          <p className="page5-image-label">未戴工作帽</p>
        </div>
        <div className="page5-image-item">
          <div className="page5-image-placeholder">
            <img src={p3} alt="未戴口罩" className="page5-alert-image" />
          </div>
          <p className="page5-image-label">未戴口罩</p>
        </div>
        <div className="page5-image-item">
          <div className="page5-image-placeholder">
            <img src={p4} alt="未盖垃圾桶" className="page5-alert-image" />
          </div>
          <p className="page5-image-label">未盖垃圾桶</p>
        </div>
        <div className="page5-image-item">
          <div className="page5-image-placeholder">
            <img src={p2} alt="未穿工作服" className="page5-alert-image" />
          </div>
          <p className="page5-image-label">未穿工作服</p>
        </div>
      </div>

      {/* <div className="scroll-tip">上滑继续</div> */}
    </div>
  );
}
