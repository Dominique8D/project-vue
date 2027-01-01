<script lang="ts">
import { defineComponent, h, type VNode, type VNodeArrayChildren, type VNodeChild } from 'vue'

type InlineTag = 'strong' | 'em'
type InlineElement = { tag: InlineTag; children: VNodeArrayChildren }

function isInlineTag(tag: string): tag is InlineTag {
  return tag === 'strong' || tag === 'em'
}

function renderInlineMarkup(content: string): VNodeChild[] {
  const output: VNodeChild[] = []
  const stack: InlineElement[] = []
  const tokens = /<\/?(?:strong|em)>/g
  let cursor = 0

  function append(node: VNodeChild) {
    const parent = stack[stack.length - 1]
    if (parent) parent.children.push(node)
    else output.push(node)
  }

  for (const match of content.matchAll(tokens)) {
    const index = match.index
    if (index > cursor) append(content.slice(cursor, index))

    const tagMatch = /^<(\/?)(strong|em)>$/.exec(match[0])
    if (tagMatch && isInlineTag(tagMatch[2])) {
      const [, closing, tag] = tagMatch
      if (closing) {
        const current = stack[stack.length - 1]
        if (current?.tag === tag) {
          stack.pop()
          append(h(current.tag, current.children))
        } else {
          append(match[0])
        }
      } else {
        stack.push({ tag, children: [] })
      }
    }

    cursor = index + match[0].length
  }

  if (cursor < content.length) append(content.slice(cursor))

  while (stack.length) {
    const current = stack.pop()
    if (current) append(h(current.tag, current.children))
  }

  return output
}

export default defineComponent({
  props: {
    content: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    return (): VNode => h('p', { class: 'gospel-paragraph' }, renderInlineMarkup(props.content))
  },
})
</script>
