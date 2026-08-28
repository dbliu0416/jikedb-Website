import { BackButton } from "../../components";

export default function Tools() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
		{/* 返回按钮 */}
		<BackButton />
		{/* <h1 className="text-3xl font-bold mb-10">社区资讯</h1> */}

		<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
	  
			<a href="https://www.ithome.com/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">IT之家</h2>
					<p className="text-text-secondary text-sm">
					  IT之家，软媒旗下科技门户网站 - 爱科技，爱这里。
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>
			
			<a href="https://www.zhihu.com/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">知乎</h2>
					<p className="text-text-secondary text-sm">
						有问题，就会有答案
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>
				  
			<a href="https://juejin.cn/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">稀土掘金</h2>
					<p className="text-text-secondary text-sm">
						一个帮助开发者成长的社区
					</p>
					<p className="text-text-secondary text-sm">
						Become a Better Developer by Sharing and Learning
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>
			
			<a href="https://www.runoob.com/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">菜鸟教程</h2>
					<p className="text-text-secondary text-sm">
						学的不仅是技术，更是梦想。
					</p>
					<p className="text-text-secondary text-sm">
						让每一个热爱学习的人，都拥有改变世界的起点。
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://keyushe.com/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">科鱼社</h2>
					<p className="text-text-secondary text-sm">
						有趣有盼，不负生活热爱。
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://www.meiriyikan.com/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">每日一看</h2>
					<p className="text-text-secondary text-sm">
						每天10分钟，喂饱大脑，放松心情。
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://chishenme.xyz/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">中午吃什么</h2>
					<p className="text-text-secondary text-sm">
						随机解锁一个美食
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://risingstars.js.org/2025/zh" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">JavaScript 明星项目</h2>
					<p className="text-text-secondary text-sm">
						前端主流技术统计
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://openjdk.org/projects/jdk/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">OpenJDK</h2>
					<p className="text-text-secondary text-sm">
						Java 标准发源地
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://docs.oracle.com/en/java/javase/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">Java 官网文档</h2>
					<p className="text-text-secondary text-sm">
						Oracle 官方JDK
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://gogoame.sumbioun.com/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">午後雨</h2>
					<p className="text-text-secondary text-sm">
						一个网络艺术实验，有来自196个国家的100万多人访问，贡献了超过12.5万条独立条目。
					</p>
					<span className="inline-block mt-4 text-sm text-green-700 bg-green-50px-3 hover:bg-green-100 transition-colors py-1 rounded cursor-pointer">
					  点击跳转
					</span>
				</div>
			</a>

			<a href="https://freenav.net/" target="_blank" rel="noopener noreferrer"
			className="block hover:bg-gray-100 transition-colors cursor-pointer">
				<div className="p-6 border border-border rounded-lg">
					<h2 className="text-lg font-bold mb-3">FreeNav 免费软件导航</h2>
					<p className="text-text-secondary text-sm">
						精选免费 / 开源软件导航。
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