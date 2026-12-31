window.StudyQuestionsDC ??= {};
window.StudyQuestionsDC['0'] = {
  id: '0', displayId: 'Q-0', listId: 'reading', path: 'overview',
  topic: 'Configuration comprehension', title: 'Configuration Check',
  correct: ['1-B', '2-C', '3-A'],
  translations: {
    en: {
      heading: 'Configuration Check',
      questions: [
        {
          title: 'Route origination and Origin',
          prompt: 'Which routers locally originate <code>5.5.5.5/32</code>, and what BGP Origin attribute does each set?',
          options: [
            'Only DC1 (IGP).',
            'DC1 (Incomplete via <code>redistribute connected</code>) and DC2 (IGP via <code>network</code>).',
            'DC1 (IGP) and DC2 (Incomplete).'
          ]
        },
        {
          title: 'Export route-map and Community',
          prompt: 'When DC2 advertises <code>5.5.5.5/32</code> to R2, what does <code>DC2_OUT_TO_R2</code> do?',
          options: [
            'It denies <code>5.5.5.5/32</code> from being advertised to R2.',
            'It advertises <code>5.5.5.5/32</code> without modifying any BGP attributes.',
            'It matches prefix-list <code>TARGET</code> and attaches community <code>65103:10</code>.'
          ]
        },
        {
          title: 'Local preference and Origin',
          prompt: 'Which route to <code>5.5.5.5/32</code> does R1 select, and why?',
          options: [
            'The route from DC1, because <code>R1_IN_FROM_DC1</code> sets local preference to 200, higher than the 150 set by <code>R1_IN_FROM_DC2</code>.',
            'The route from DC2, because a lower local preference is better.',
            'The route from DC2, because its IGP Origin takes precedence over local preference.'
          ]
        }
      ]
    },
    zh: {
      heading: '配置阅读入门测试',
      questions: [
        {
          title: '起源与 Origin',
          prompt: '在当前配置下，哪几台路由器本地起源了 <code>5.5.5.5/32</code>，它们对应的 BGP Origin 属性分别是什么？',
          options: [
            '仅 DC1 起源（IGP）',
            'DC1 起源（Incomplete，<code>redistribute connected</code>）和 DC2 起源（IGP，<code>network</code>）',
            'DC1 起源（IGP）和 DC2 起源（Incomplete）'
          ]
        },
        {
          title: '出口策略与 Community',
          prompt: 'DC2 在向 R2 通告 <code>5.5.5.5/32</code> 时，通过 <code>DC2_OUT_TO_R2</code> 做了什么操作？',
          options: [
            '拒绝向 R2 通告 <code>5.5.5.5/32</code>',
            '不做任何属性修改，直接通告 <code>5.5.5.5/32</code>',
            '匹配前缀列表 <code>TARGET</code> 并附加 community <code>65103:10</code>'
          ]
        },
        {
          title: 'LP 优先于 Origin',
          prompt: '无链路故障时，路由器 R1 会选择哪条去往 <code>5.5.5.5/32</code> 的路由，原因是什么？',
          options: [
            '来自 DC1 的路由，因为 <code>R1_IN_FROM_DC1</code> 的 <code>local-preference 200</code> 高于 <code>R1_IN_FROM_DC2</code> 的 <code>150</code>',
            '来自 DC2 的路由，因为 <code>local-preference</code> 数值越小越优',
            '来自 DC2 的路由，因为 DC2 的 Origin（IGP）优先于 <code>local-preference</code>'
          ]
        }
      ]
    }
  }
};
