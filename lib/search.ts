export type SearchCategory = "博客" | "工具" | "AI" | "娱乐";

export type SearchEntry = {
  name: string;
  description: string;
  href: string;
  category: SearchCategory;
  external?: boolean;
};

function normalize(value: string) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function isSubsequence(query: string, text: string) {
  let matched = 0;
  for (const char of text) {
    if (char === query[matched]) matched += 1;
    if (matched === query.length) return true;
  }
  return false;
}

/**
 * 打分规则：名称前缀 > 名称包含 > 名称/描述/分类包含 > 名称子序列。
 * 多个关键词用空格分隔时，要求每个关键词都能命中。
 */
function scoreEntry(entry: SearchEntry, query: string) {
  const tokens = normalize(query).split(" ").filter(Boolean);
  if (tokens.length === 0) return -1;

  const name = normalize(entry.name);
  const haystack = normalize(
    `${entry.name} ${entry.description} ${entry.category}`
  );

  let score = 0;
  for (const token of tokens) {
    if (name.startsWith(token)) {
      score += 4;
    } else if (name.includes(token)) {
      score += 3;
    } else if (haystack.includes(token)) {
      score += 2;
    } else if (token.length >= 3 && isSubsequence(token, name)) {
      score += 1;
    } else {
      return -1;
    }
  }

  return score;
}

export function searchEntries(
  entries: SearchEntry[],
  query: string
): SearchEntry[] {
  if (!normalize(query)) return [];

  return entries
    .map((entry) => ({ entry, score: scoreEntry(entry, query) }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.entry);
}
