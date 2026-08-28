import { BackButton } from "../../components";

export default function Tools() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
		{/* 返回按钮 */}
		<BackButton />
      {/* <h1 className="text-3xl font-bold mb-10">在线工具</h1> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

		<a href="/tools/exercises" target="_blank" rel="noopener noreferrer" 
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">健身动作库</h2>
				<p className="text-text-secondary text-sm">
				  1324 个健身动作，含 GIF 演示和中文分步教程
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>

		<a href="https://www.alltoall.net/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">ALL TO ALL在线格式转换</h2>
				<p className="text-text-secondary text-sm">
					致力于提供免费并且好用的在线转换服务。
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
	  
		<a href="https://cli.im/" target="_blank" rel="noopener noreferrer" 
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">草料二维码</h2>
				<p className="text-text-secondary text-sm">
				  国内专业二维码服务提供商,提供二维码生成,美化,印制,管理,统计等服务。
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>

		<a href="https://time.six01.cn/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">时间戳转换工具</h2>
				<p className="text-text-secondary text-sm">
					简单快捷的在线时间戳转换工具，支持秒级和毫秒级时间戳互转
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
		
		<a href="https://tool.browser.qq.com/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">帮小忙</h2>
				<p className="text-text-secondary text-sm">
					腾讯QQ浏览器在线工具箱
				</p><br/>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
			  
		<a href="https://timehelp.cn/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">时间戳在线转换工具</h2>
				<p className="text-text-secondary text-sm">
					Unix 时间戳、北京时间、毫秒/秒级时间戳在线转换
				</p><br/>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
		
		<a href="https://www.sojson.com/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">SO JSON在线工具</h2>
				<p className="text-text-secondary text-sm">
					为了提供优质的在线工具而创建
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>

		<a href="https://www.wenshushu.cn/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">文叔叔</h2>
				<p className="text-text-secondary text-sm">
					文叔叔是一款可以将任意文件，简单、安全、极速传给你朋友的工具。
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					点击跳转
				</span>
			</div>
		</a>
		
      </div>
    </div>
  );
}