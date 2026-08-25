'use client'; // 添加这一行，标记为客户端组件

import Link from "next/link";
import { useState, useEffect } from "react";

// 3174683528
// 定义 hitokoto.cn API 返回的数据类型
interface HitokotoResponse {
  id: number;
  uuid: string;
  hitokoto: string;
  type: string;
  from: string;
  from_who: string | null;
  creator: string;
  creator_uid: number;
  reviewer: number;
  commit_from: string;
  created_at: string;
  length: number;
}

export default function Home() {
	const [hitokotoData, setHitokotoData] = useState<HitokotoResponse | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [copySuccess, setCopySuccess] = useState(false);
	
	useEffect(() => {
		async function loadData() {
			try {
				setLoading(true);
				const result = await fetchHitokoto();
				setHitokotoData(result);
				setError(null);
			} catch (err) {
				console.error(err);
				// setError(err.message);
			} finally {
				setLoading(false);
			}
		}
		loadData();
	}, []);
	
	// 复制功能
	const handleCopy = async (text: string, from: string) => {
		const copyText = `"${text}" —— ${from}`;
		try {
		  await navigator.clipboard.writeText(copyText);
		  setCopySuccess(true);
		  setTimeout(() => setCopySuccess(false), 2000); // 2秒后隐藏提示
		} catch (err) {
		  console.error('复制失败:', err);
		  // 降级方案：使用传统方法
		  try {
			const textarea = document.createElement('textarea');
			textarea.value = copyText;
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand('copy');
			document.body.removeChild(textarea);
			setCopySuccess(true);
			setTimeout(() => setCopySuccess(false), 2000);
		  } catch (fallbackErr) {
			alert('复制失败，请手动复制');
		  }
		}
	};
	
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <section className="mb-20">
        <h1 className="text-4xl font-bold mb-6">进,无止境</h1>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
	    {/* 博客 */}
        <Link
			href="/blog"
			className="group p-8 border border-border rounded-lg hover:border-text-primary transition-colors">
			<h2 className="text-xl font-semibold mb-3 group-hover:underline">
				博客 →
			</h2>
			<p className="text-text-secondary">
				技术文章、学习笔记、开发心得
			</p>
        </Link>
		{/* 工具 */}
        <Link
			href="/tools"
			className="group p-8 border border-border rounded-lg hover:border-text-primary transition-colors">
			<h2 className="text-xl font-semibold mb-3 group-hover:underline">
				工具 →
			</h2>
			<p className="text-text-secondary">
				在线小工具，提升开发效率
			</p>
        </Link>
		{/* AI */}
		<Link
			href="/ai"
			className="group p-8 border border-border rounded-lg hover:border-text-primary transition-colors">
			<h2 className="text-xl font-semibold mb-3 group-hover:underline">
				AI →
			</h2>
			<p className="text-text-secondary">
				国内外主流AI平台，智能问答、创作助手
			</p>
		</Link>
		{/* 娱乐 */}
		<Link
			href="/entertainment"
			className="group p-8 border border-border rounded-lg hover:border-text-primary transition-colors">
			<h2 className="text-xl font-semibold mb-3 group-hover:underline">
				娱乐 →
			</h2>
			<p className="text-text-secondary">
				影音Web推荐，社区资讯
			</p>
		</Link>
      </section>
	  
	  
	  {/* 显示一言数据 */}
	  <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
	    {loading && (
	  	<p className="text-text-secondary text-center">加载中...</p>
	    )}
	    
	    {error && (
	  	<p className="text-red-500 text-center">加载失败: {error}</p>
	    )}
	    
	  {hitokotoData && (
	  	<div className="text-center">
	  	  <div className="relative group cursor-pointer" onClick={() => handleCopy(hitokotoData.hitokoto, hitokotoData.from)}>
	  		<p className="text-xl font-medium text-gray-800 italic leading-relaxed hover:text-blue-600 transition-colors">
	  		  " {hitokotoData.hitokoto} "
	  		</p>
	  		<p className="mt-3 text-sm text-gray-500">
	  		  —— {hitokotoData.from}
	  		</p>
	  	  </div>
	  	  {/* 复制成功提示 */}
	  	  {copySuccess && (
	  		<div className="mt-3 text-sm text-green-600 font-medium animate-pulse">
	  		  ✅ 已复制到剪贴板！
	  		</div>
	  	  )}
	  	</div>
	  )}
	  </div>
    </div>
  );
}

// 封装的 fetch 函数 - 使用 hitokoto.cn API
async function fetchHitokoto(): Promise<HitokotoResponse> {
  try {
    const response = await fetch('https://v1.hitokoto.cn');
    console.log('response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: HitokotoResponse = await response.json();
    console.log('API 返回数据:', data);
    console.log('一言内容:', data.hitokoto);
    console.log('出处:', data.from);
    
    return data;
  } catch (error) {
	console.error(error);
    // console.error('Fetch error:', error.message);
    throw error;
  }
}