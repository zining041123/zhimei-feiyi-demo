/**
 * 后端在演示模式下会返回 knowledgeAugmented / retrievedDemoChunkIds，
 * 用于向验收方说明「伪 RAG 拼接 + 千问推理」的分工。
 */
export function formatKnowledgeAugmentationHint(res) {
  if (!res?.knowledgeAugmented) return undefined
  const ids =
    Array.isArray(res.retrievedDemoChunkIds) && res.retrievedDemoChunkIds.length
      ? res.retrievedDemoChunkIds.join('、')
      : null
  return ids
    ? `演示知识库条目 ${ids} 已写入上下文；回答由通义千问在线生成。`
    : `演示知识库检索已写入上下文；回答由通义千问在线生成。`
}
