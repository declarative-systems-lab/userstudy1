window.StudyQuestions ??= {};
window.StudyQuestions['0'] = {
  id: '0', listId: 'reading', path: 'no-failures',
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
            'Only X (IGP).',
            'X (Incomplete via <code>redistribute connected</code>) and S (IGP via <code>network</code>).',
            'X (IGP) and S (Incomplete).'
          ]
        },
        {
          title: 'Community and AS-path prepending',
          prompt: 'How does B process the route to <code>5.5.5.5/32</code> it receives from S?',
          options: [
            'B rejects the route.',
            'B accepts the route without changing the AS path.',
            'B matches community <code>65103:10</code> set by S and prepends AS <code>65105</code> once more.'
          ]
        },
        {
          title: 'Local preference and Origin',
          prompt: 'Which route to <code>5.5.5.5/32</code> does A select, and why?',
          options: [
            'The route from X, because <code>FROM_X</code> sets local preference to 200, higher than the 150 set by <code>FROM_S</code>.',
            'The route from S, because a lower local preference is better.',
            'The route from S, because its IGP Origin takes precedence over local preference.'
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
          options: ['仅 X 起源（IGP）', 'X 起源（Incomplete，<code>redistribute connected</code>）和 S 起源（IGP，<code>network</code>）', 'X 起源（IGP）和 S 起源（Incomplete）']
        },
        {
          title: '跨设备 Community 与 Prepend',
          prompt: '无链路故障时，路由器 B 从 S 收到 <code>5.5.5.5/32</code> 后，对这条路由做了什么处理？',
          options: ['拒绝接收该路由', '不做修改，直接以原 AS-path 接收', '因匹配到 S 打上的 community <code>65103:10</code>，额外 prepend 一次 AS <code>65105</code>']
        },
        {
          title: 'LP 优先于 Origin',
          prompt: '无链路故障时，路由器 A 会选择哪条去往 <code>5.5.5.5/32</code> 的路由，原因是什么？',
          options: ['来自 X 的路由，因为 <code>FROM_X</code> 的 <code>local-preference 200</code> 高于 <code>FROM_S</code> 的 <code>150</code>', '来自 S 的路由，因为 <code>local-preference</code> 数值越小越优', '来自 S 的路由，因为 S 的 Origin（IGP）优先于 <code>local-preference</code>']
        }
      ]
    }
  }
};
