module.exports = {
  extends: ['@commitlint/config-conventional'],

  // 自定义提交类型规则
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能
        'fix', // 修复bug
        'docs', // 文档变更
        'style', // 格式调整（不影响代码功能）
        'refactor', // 重构（不修复bug也不添加功能）
        'perf', // 性能优化
        'test', // 添加或修改测试
        'build', // 构建系统或外部依赖的变更
        'ci', // CI配置文件和脚本的变更
        'chore', // 其他杂项变更（不修改src或测试文件）
        'revert', // 回滚之前的提交
      ],
    ],
    // 其他规则...
  },

  // 自定义消息模板
  prompt: {
    messages: {
      type: '选择提交类型:',
      scope: '选择修改范围 (可选):',
      subject: '简短描述:',
      body: '详细描述 (可选):',
      isBreaking: '是否是重大变更?',
      breakingBody: '重大变更说明 (可选):',
      breaking: '重大变更描述:',
      footerPrefixesSelect: '选择关联的问题类型:',
      customFooterPrefix: '自定义关联的问题类型:',
      footer: '关联的问题 (可选):',
      confirmCommit: '确认提交?',
    },
    questions: {
      type: {
        description: '可用的提交类型:',
        enum: {
          feat: {
            description: '添加新功能',
            title: 'Features',
            emoji: '✨',
          },
          fix: {
            description: '修复bug',
            title: 'Bug Fixes',
            emoji: '🐛',
          },
          docs: {
            description: '文档变更',
            title: 'Documentation',
            emoji: '📚',
          },
          style: {
            description: '格式调整（不影响代码功能）',
            title: 'Styles',
            emoji: '💎',
          },
          refactor: {
            description: '重构（不修复bug也不添加功能）',
            title: 'Code Refactoring',
            emoji: '📦',
          },
          perf: {
            description: '性能优化',
            title: 'Performance Improvements',
            emoji: '🚀',
          },
          test: {
            description: '添加或修改测试',
            title: 'Tests',
            emoji: '🚨',
          },
          build: {
            description: '构建系统或外部依赖的变更',
            title: 'Builds',
            emoji: '🛠',
          },
          ci: {
            description: 'CI配置文件和脚本的变更',
            title: 'Continuous Integrations',
            emoji: '⚙️',
          },
          chore: {
            description: '其他杂项变更（不修改src或测试文件）',
            title: 'Chores',
            emoji: '♻️',
          },
          revert: {
            description: '回滚之前的提交',
            title: 'Reverts',
            emoji: '🗑',
          },
        },
      },
    },
  },
}
