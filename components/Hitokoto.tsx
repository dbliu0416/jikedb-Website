"use client";

import { useEffect, useState } from "react";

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

export default function Hitokoto() {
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
	  <div className="card mt-12 bg-accent-soft px-6 py-8 text-center">
	    {loading && (
	  	<p className="text-sm text-text-secondary">加载中...</p>
	    )}
	    
	    {error && (
	  	<p className="text-sm text-danger">加载失败: {error}</p>
	    )}
	    
	  {hitokotoData && (
	  	<div>
	  	  <div className="relative group cursor-pointer" onClick={() => handleCopy(hitokotoData.hitokoto, hitokotoData.from)}>
	  		<p className="text-lg font-medium leading-relaxed text-text-primary transition-colors duration-200 hover:text-accent-strong sm:text-xl">
	  		  &quot; {hitokotoData.hitokoto} &quot;
	  		</p>
	  		<p className="mt-3 text-xs text-text-secondary">
	  		  —— {hitokotoData.from}
	  		</p>
	  	  </div>
	  	  {/* 复制成功提示 */}
	  	  {copySuccess && (
	  		<div className="mt-3 text-xs font-medium text-accent-strong">
	  		  ✅ 已复制到剪贴板！
	  		</div>
	  	  )}
	  	</div>
	  )}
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
