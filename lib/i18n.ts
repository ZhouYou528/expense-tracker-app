export type Locale = "zh" | "en";

export const translations = {
  zh: {
    nav: {
      dashboard: "仪表盘",
      expenses: "流水",
      recurring: "定期支出",
      assets: "资产",
    },
    auth: {
      login: "使用 Google 登录",
      signOut: "退出登录",
    },
    dashboard: {
      title: "仪表盘",
      monthlyTarget: "本月目标",
      spent: "已花费",
      remaining: "剩余额度",
      noTarget: "未设置目标",
      aiSuggestions: "AI 建议",
      aiLoading: "分析中…",
      aiError: "获取建议失败",
      dailySummary: "每日汇总",
      weeklySummary: "每周汇总",
      monthlySummary: "每月汇总",
      byCategory: "按分类",
    },
    expenses: {
      title: "流水",
      addExpense: "记一笔",
      amount: "金额",
      category: "分类",
      description: "描述",
      date: "日期",
      noExpenses: "暂无记录",
      total: "合计",
    },
    recurring: {
      title: "定期支出",
      add: "添加定期支出",
      frequency: "频率",
      weekly: "每周",
      monthly: "每月",
      nextDue: "下次到期",
      noRecurring: "暂无定期支出",
    },
    monthlyTarget: {
      setTarget: "设置月度目标",
      targetAmount: "目标金额",
      forMonth: "月份",
    },
    assets: {
      title: "资产",
      comingSoon: "功能开发中",
      description: "资产统计功能即将上线。",
    },
    common: {
      save: "保存",
      cancel: "取消",
      delete: "删除",
      edit: "编辑",
      loading: "加载中…",
      error: "出错了",
    },
  },
  en: {
    nav: {
      dashboard: "Dashboard",
      expenses: "Expenses",
      recurring: "Recurring",
      assets: "Assets",
    },
    auth: {
      login: "Sign in with Google",
      signOut: "Sign out",
    },
    dashboard: {
      title: "Dashboard",
      monthlyTarget: "Monthly target",
      spent: "Spent",
      remaining: "Remaining",
      noTarget: "No target set",
      aiSuggestions: "AI suggestions",
      aiLoading: "Analyzing…",
      aiError: "Failed to load suggestions",
      dailySummary: "Daily summary",
      weeklySummary: "Weekly summary",
      monthlySummary: "Monthly summary",
      byCategory: "By category",
    },
    expenses: {
      title: "Expenses",
      addExpense: "Add expense",
      amount: "Amount",
      category: "Category",
      description: "Description",
      date: "Date",
      noExpenses: "No expenses yet",
      total: "Total",
    },
    recurring: {
      title: "Recurring expenses",
      add: "Add recurring",
      frequency: "Frequency",
      weekly: "Weekly",
      monthly: "Monthly",
      nextDue: "Next due",
      noRecurring: "No recurring expenses",
    },
    monthlyTarget: {
      setTarget: "Set monthly target",
      targetAmount: "Target amount",
      forMonth: "Month",
    },
    assets: {
      title: "Assets",
      comingSoon: "Coming soon",
      description: "Asset tracking will be available here.",
    },
    common: {
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      loading: "Loading…",
      error: "Error",
    },
  },
} as const;

type NestedKeyOf<T, Prefix extends string = ""> = T extends object
  ? {
      [K in keyof T]: T[K] extends object
        ? NestedKeyOf<T[K], `${Prefix}${K & string}.`> | `${Prefix}${K & string}`
        : `${Prefix}${K & string}`;
    }[keyof T]
  : never;

export type TranslationKey = NestedKeyOf<(typeof translations)["zh"]>;
