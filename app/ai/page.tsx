import { BackButton } from "../../components";

export default function Tools() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
		{/* 返回按钮 */}
		<BackButton />
      {/* <h1 className="text-3xl font-bold mb-10">AI工具库</h1> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
	  
		<a href="https://chat.deepseek.com/" target="_blank" rel="noopener noreferrer" 
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">DeepSeek‑深度求索</h2>
				<p className="text-text-secondary text-sm">
				  探索未至之境
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
	  
		<a href="https://www.doubao.com/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">豆包（字节跳动）</h2>
				<p className="text-text-secondary text-sm">
					工作新习惯，先让豆包干
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
		
		<a href="https://tongyi.aliyun.com/qianwen/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">通义千问（阿里）</h2>
				<p className="text-text-secondary text-sm">
					机器负责加班，人类负责生活
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>

		<a href="https://kimi.moonshot.cn/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">Kimi（月之暗面 Moonshot）</h2>
				<p className="text-text-secondary text-sm">
					问点难的，让我多想一步
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>

		<a href="https://aistudio.xiaomimimo.com/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">MiMo</h2>
				<p className="text-text-secondary text-sm">
					与你同行，探索智能的温度
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>

		<a href="https://chatglm.cn/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">智谱清言 (GLM)</h2>
				<p className="text-text-secondary text-sm">
					思考，不止于答案
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
		
		<a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">ChatGPT‑OpenAI(🌐科学上网)</h2>
				<p className="text-text-secondary text-sm">
					Benefit All Humanity, Never Harm
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
		
		<a href="https://claude.ai/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">Claude‑Anthropic(🌐科学上网)</h2>
				<p className="text-text-secondary text-sm">
					Helpful, Harmless, Honest
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
		
		<a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">Gemini‑谷歌(🌐科学上网)</h2>
				<p className="text-text-secondary text-sm">
					Organize & Empower, Responsibly
				</p>
				<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
				  点击跳转
				</span>
			</div>
		</a>
		
		<a href="https://grok.x.ai/" target="_blank" rel="noopener noreferrer"
		className="block hover:bg-gray-100 transition-colors cursor-pointer">
			<div className="p-6 border border-border rounded-lg">
				<h2 className="text-lg font-bold mb-3">Grok‑xAI(🌐科学上网)</h2>
				<p className="text-text-secondary text-sm">
					Understand the Universe, Speak Unfiltered Truth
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