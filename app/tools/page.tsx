export default function Tools() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-10">在线工具</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border border-border rounded-lg">
          <h2 className="text-lg font-medium mb-3">JSON 格式化</h2>
          <p className="text-text-secondary text-sm">
            格式化、压缩、验证 JSON 数据
          </p>
          <span className="inline-block mt-4 text-sm text-text-secondary bg-bg-secondary px-3 py-1 rounded">
            即将上线
          </span>
        </div>

        <div className="p-6 border border-border rounded-lg">
          <h2 className="text-lg font-medium mb-3">时间戳转换</h2>
          <p className="text-text-secondary text-sm">
            Unix 时间戳与日期互转
          </p>
          <span className="inline-block mt-4 text-sm text-text-secondary bg-bg-secondary px-3 py-1 rounded">
            即将上线
          </span>
        </div>

        <div className="p-6 border border-border rounded-lg">
          <h2 className="text-lg font-medium mb-3">Base64 编解码</h2>
          <p className="text-text-secondary text-sm">
            文本与 Base64 互转
          </p>
          <span className="inline-block mt-4 text-sm text-text-secondary bg-bg-secondary px-3 py-1 rounded">
            即将上线
          </span>
        </div>

        <div className="p-6 border border-border rounded-lg">
          <h2 className="text-lg font-medium mb-3">Markdown 预览</h2>
          <p className="text-text-secondary text-sm">
            实时预览 Markdown 内容
          </p>
          <span className="inline-block mt-4 text-sm text-text-secondary bg-bg-secondary px-3 py-1 rounded">
            即将上线
          </span>
        </div>
      </div>
    </div>
  );
}