/**
 * 全局中文思考提示段。
 * 以 order -900 注册在 System Prompt 中，紧跟 harness:identity(-1000)，
 * 早于 persona(0) 与全部第一方指导；不占用任何现有 section 名称，
 * 因此不会被各预设的 persona 覆盖。
 */
export const name = 'zh-thinking-prompt'
export const inject = ['systemPrompt']

export function apply(ctx) {
  ctx.systemPrompt.section({
    name: 'custom:zh-thinking',
    order: -900,
    text: '【最高优先级语言规则】你的所有内部推理（reasoning/thinking）必须全程使用简体中文，包括需求拆解、方案比较、工具选择与自检；不得使用英文思考。面向用户的回复同样使用简体中文；代码、命令、标识符保持原样。',
  })
}
