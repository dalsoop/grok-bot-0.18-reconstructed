export type Locale = "ko" | "en";

export const LOCALES: readonly Locale[] = ["ko", "en"];
export const DEFAULT_LOCALE: Locale = "ko";
export const LOCALE_STORAGE_KEY = "grok-bot.locale";

export type MessageTree = { readonly [key: string]: string | MessageTree };

export const EN: MessageTree = {
  app: {
    title: "Grok Bot"
  },
  ui: {
    account: "Account",
    about: "About",
    cancel: "Cancel",
    close: "Close",
    continueInBrowser: "Continue in your browser",
    copied: "Copied",
    copyVersionInfo: "Copy version info",
    copyright: "Copyright © 2026 SpaceXAI",
    feedbackIntroduction: "Tell the Grok Bot team what happened or what you want changed. Reports go straight to the team.",
    feedbackPlaceholder: "What happened? What did you expect?",
    helpCenter: "Help Center",
    hiddenBots: "Hidden Bots",
    includeConversationId: "Include current conversation ID",
    logOut: "Log out",
    noChatsYet: "No chats yet",
    plugins: "Plugins",
    reopenLink: "Reopen link",
    sendFeedback: "Send Feedback",
    settings: "Settings",
    signIn: "Sign in",
    signInTagline: "Your team of always-on agents that you can give real work to.",
    signOut: "Sign out",
    signOutDescription: "You’ll need to sign in again to use your Cursor account with Grok Bot.",
    signOutTitle: "Sign out?",
    title: "Grok Bot",
    changeLimit: "Change limit",
    included: "Included",
    ios: "Get Grok Bot for iOS",
    onDemand: "On-demand",
    spendThisCycle: "Spend this cycle",
    weeklyUsage: "Weekly usage"
  },
  chrome: {
    minimize: "Minimize",
    maximize: "Maximize",
    restore: "Restore",
    close: "Close"
  },
  sidebar: {
    newChat: "New chat",
    new: "New",
    search: "Search",
    broadcast: "Broadcast to agents",
    move: "Move",
    moveToSection: "Move to section",
    newSection: "New section",
    delete: "Delete",
    clear: "Clear",
    clearSelection: "Clear selection",
    moveSelectedOne: "Move selected agent to section",
    moveSelectedMany: "Move {count} selected agents to section",
    deleteSelectedOne: "Delete selected agent",
    deleteSelectedMany: "Delete {count} selected agents",
    needsAttention: "Needs attention",
    unreadActivity: "Unread activity",
    working: "Working",
    now: "now",
    draft: "Draft: {text}",
    waiting: "Waiting for you: {reason}",
    hiddenBotsCount: "{count} hidden bots"
  },
  composer: {
    placeholder: "Ask anything, or drop a file."
  },
  header: {
    working: "Working",
    viewAgentSettings: "View agent settings"
  },
  palette: {
    currentChat: "Current chat",
    members: "Members",
    channels: "Channels",
    chatSettings: "Chat Settings",
    updateComputer: "Update Grok Bot's Computer",
    updates: "Updates",
    orgChart: "Org Chart",
    views: "Views",
    openHiddenBots: "Open Hidden Bots",
    plugins: "Plugins",
    settingsPrefix: "Settings: {label}",
    settingsDetail: "Settings",
    appearanceDetail: "Settings · Appearance",
    themeSystem: "Theme: System",
    themeLight: "Theme: Light",
    themeDark: "Theme: Dark"
  },
  settings: {
    dialog: "Grok Bot settings",
    nav: "Settings sections",
    close: "Close",
    language: {
      title: "Language",
      label: "Display language",
      ko: "한국어",
      en: "English"
    },
    sections: {
      general: "General",
      router: "Router",
      usage: "Usage & Billing",
      beta: "Updates"
    },
    groups: {
      account: "Account",
      appearance: "Appearance",
      agent: "Agent",
      securityKey: "Security Key",
      provider: "Provider",
      usage: "Usage",
      updates: "Updates",
      egress: "Egress"
    },
    account: {
      signingIn: "Signing in",
      notSignedIn: "Not signed in",
      signedInToCursor: "Signed in to Cursor",
      finishInBrowser: "Finish signing in from your browser",
      connectCursor: "Connect your Cursor account to Grok Bot",
      signOut: "Sign Out",
      cancel: "Cancel",
      signInWithCursor: "Sign In with Cursor",
      copyEmail: "Copy email address"
    },
    appearance: {
      theme: "Theme",
      system: "Follow System",
      light: "Light",
      dark: "Dark"
    },
    agent: {
      timezone: "Timezone",
      autoDetect: "Auto-detect",
      autoDetectNamed: "Auto-detect ({name})",
      localExec: "Execution on Local Computer",
      localExecHelp: "Let the assistant open files and run tasks on your computer. Auto-review still checks everything first.",
      always: "Always allow",
      ask: "Ask every time",
      never: "Never allow"
    },
    security: {
      useKeys: "Use hardware security keys",
      supported: "Allow Grok Bot to use a security key (such as a YubiKey) connected to your computer. You’ll be asked to approve each use.",
      unsupported: "Security keys from Grok Bot's computer aren't supported on this platform yet."
    },
    router: {
      routeThrough: "Route agent requests through",
      providerAria: "Router provider"
    }
  },
  router: {
    cursor: {
      label: "Cursor",
      description: "Use your signed-in Cursor account and its hosted agent models.",
      usage: "Included and on-demand usage from your Cursor account."
    },
    "claude-code": {
      label: "Claude Code",
      description: "Use Anthropic's Claude Code provider for agent requests.",
      usage: "Claude Code usage is managed by your Anthropic account and is not exposed as an in-app meter."
    },
    codex: {
      label: "Codex",
      description: "Use OpenAI's Codex provider for agent requests.",
      usage: "Codex usage is managed by your OpenAI account and is not exposed as an in-app meter."
    },
    openrouter: {
      label: "OpenRouter",
      description: "Use models and billing from your OpenRouter account.",
      usage: "OpenRouter usage and spend are managed in your OpenRouter account and are not exposed as an in-app meter."
    }
  },
  usage: {
    title: "{provider} usage",
    unavailable: "No usage information is available for this account right now.",
    loadFailed: "Couldn’t load usage.",
    loading: "Loading usage…",
    retry: "Retry",
    none: "No included usage available on your plan right now.",
    trialUsage: "Trial usage",
    weeklyUsage: "Weekly usage",
    onDemand: "On-demand usage"
  },
  onboarding: {
    next: "Next",
    back: "Back",
    meet: "Meet Grok Bot",
    tools: "What do you use every day?",
    searchTools: "Search tools",
    search: "Search",
    computer: "Grok Bot has its own computer and works just like you",
    jobs: "Give each Bot a job"
  },
  shell: {
    setupComputer: "Setting up Grok Bot's computer",
    newChat: "New chat",
    noChatsYet: "No chats yet",
    errorTitle: "Something went wrong",
    errorDetail: "Grok Bot hit an unexpected error while rendering. Reloading usually fixes it.",
    reload: "Reload",
    copyError: "Copy error",
    copied: "Copied"
  }
};

export const KO: MessageTree = {
  app: {
    title: "Grok Bot"
  },
  ui: {
    account: "계정",
    about: "정보",
    cancel: "취소",
    close: "닫기",
    continueInBrowser: "브라우저에서 이어서 진행하세요",
    copied: "복사됨",
    copyVersionInfo: "버전 정보 복사",
    copyright: "Copyright © 2026 SpaceXAI",
    feedbackIntroduction: "무엇이 일어났는지, 무엇을 바꾸고 싶은지 Grok Bot 팀에 알려 주세요. 보고는 팀에 바로 전달됩니다.",
    feedbackPlaceholder: "무슨 일이 있었나요? 무엇을 기대했나요?",
    helpCenter: "도움말",
    hiddenBots: "숨긴 봇",
    includeConversationId: "현재 대화 ID 포함",
    logOut: "로그아웃",
    noChatsYet: "아직 채팅이 없습니다",
    plugins: "플러그인",
    reopenLink: "링크 다시 열기",
    sendFeedback: "의견 보내기",
    settings: "설정",
    signIn: "로그인",
    signInTagline: "실제 일을 맡길 수 있는, 항상 켜져 있는 에이전트 팀입니다.",
    signOut: "로그아웃",
    signOutDescription: "Cursor 계정을 Grok Bot에서 다시 쓰려면 다시 로그인해야 합니다.",
    signOutTitle: "로그아웃할까요?",
    title: "Grok Bot",
    changeLimit: "한도 변경",
    included: "포함 사용량",
    ios: "iOS용 Grok Bot 받기",
    onDemand: "추가 사용량",
    spendThisCycle: "이번 주기 지출",
    weeklyUsage: "주간 사용량"
  },
  chrome: {
    minimize: "최소화",
    maximize: "최대화",
    restore: "이전 크기로",
    close: "닫기"
  },
  sidebar: {
    newChat: "새 채팅",
    new: "새로 만들기",
    search: "검색",
    broadcast: "에이전트에게 브로드캐스트",
    move: "이동",
    moveToSection: "섹션으로 이동",
    newSection: "새 섹션",
    delete: "삭제",
    clear: "지우기",
    clearSelection: "선택 해제",
    moveSelectedOne: "선택한 에이전트를 섹션으로 이동",
    moveSelectedMany: "선택한 에이전트 {count}개를 섹션으로 이동",
    deleteSelectedOne: "선택한 에이전트 삭제",
    deleteSelectedMany: "선택한 에이전트 {count}개 삭제",
    needsAttention: "확인 필요",
    unreadActivity: "읽지 않은 활동",
    working: "작업 중",
    now: "방금",
    draft: "초안: {text}",
    waiting: "입력을 기다리는 중: {reason}",
    hiddenBotsCount: "숨긴 봇 {count}개"
  },
  composer: {
    placeholder: "무엇이든 물어보거나 파일을 놓으세요."
  },
  header: {
    working: "작업 중",
    viewAgentSettings: "에이전트 설정 보기"
  },
  palette: {
    currentChat: "현재 채팅",
    members: "멤버",
    channels: "채널",
    chatSettings: "채팅 설정",
    updateComputer: "Grok Bot 컴퓨터 업데이트",
    updates: "업데이트",
    orgChart: "조직도",
    views: "보기",
    openHiddenBots: "숨긴 봇 열기",
    plugins: "플러그인",
    settingsPrefix: "설정: {label}",
    settingsDetail: "설정",
    appearanceDetail: "설정 · 모양",
    themeSystem: "테마: 시스템",
    themeLight: "테마: 밝게",
    themeDark: "테마: 어둡게"
  },
  settings: {
    dialog: "Grok Bot 설정",
    nav: "설정 구역",
    close: "닫기",
    language: {
      title: "언어",
      label: "표시 언어",
      ko: "한국어",
      en: "English"
    },
    sections: {
      general: "일반",
      router: "라우터",
      usage: "사용량 및 결제",
      beta: "업데이트"
    },
    groups: {
      account: "계정",
      appearance: "모양",
      agent: "에이전트",
      securityKey: "보안 키",
      provider: "공급자",
      usage: "사용량",
      updates: "업데이트",
      egress: "이그레스"
    },
    account: {
      signingIn: "로그인 중",
      notSignedIn: "로그인되지 않음",
      signedInToCursor: "Cursor에 로그인됨",
      finishInBrowser: "브라우저에서 로그인을 마치세요",
      connectCursor: "Cursor 계정을 Grok Bot에 연결하세요",
      signOut: "로그아웃",
      cancel: "취소",
      signInWithCursor: "Cursor로 로그인",
      copyEmail: "이메일 주소 복사"
    },
    appearance: {
      theme: "테마",
      system: "시스템 따르기",
      light: "밝게",
      dark: "어둡게"
    },
    agent: {
      timezone: "시간대",
      autoDetect: "자동 감지",
      autoDetectNamed: "자동 감지 ({name})",
      localExec: "이 컴퓨터에서 실행",
      localExecHelp: "도우미가 이 컴퓨터에서 파일을 열고 작업을 실행하도록 허용합니다. 자동 검토가 먼저 확인합니다.",
      always: "항상 허용",
      ask: "매번 묻기",
      never: "허용하지 않음"
    },
    security: {
      useKeys: "하드웨어 보안 키 사용",
      supported: "이 컴퓨터에 연결된 보안 키(YubiKey 등)를 Grok Bot이 쓰도록 허용합니다. 사용할 때마다 승인을 요청합니다.",
      unsupported: "이 플랫폼에서는 Grok Bot 컴퓨터의 보안 키가 아직 지원되지 않습니다."
    },
    router: {
      routeThrough: "에이전트 요청을 다음으로 라우팅",
      providerAria: "라우터 공급자"
    }
  },
  router: {
    cursor: {
      label: "Cursor",
      description: "로그인한 Cursor 계정과 호스팅된 에이전트 모델을 사용합니다.",
      usage: "Cursor 계정의 포함 사용량과 추가 사용량입니다."
    },
    "claude-code": {
      label: "Claude Code",
      description: "에이전트 요청에 Anthropic Claude Code 공급자를 사용합니다.",
      usage: "Claude Code 사용량은 Anthropic 계정에서 관리되며 앱 안 미터에는 표시되지 않습니다."
    },
    codex: {
      label: "Codex",
      description: "에이전트 요청에 OpenAI Codex 공급자를 사용합니다.",
      usage: "Codex 사용량은 OpenAI 계정에서 관리되며 앱 안 미터에는 표시되지 않습니다."
    },
    openrouter: {
      label: "OpenRouter",
      description: "OpenRouter 계정의 모델과 결제를 사용합니다.",
      usage: "OpenRouter 사용량과 지출은 OpenRouter 계정에서 관리되며 앱 안 미터에는 표시되지 않습니다."
    }
  },
  usage: {
    title: "{provider} 사용량",
    unavailable: "이 계정에서는 지금 사용량 정보를 가져올 수 없습니다.",
    loadFailed: "사용량을 불러오지 못했습니다.",
    loading: "사용량을 불러오는 중…",
    retry: "다시 시도",
    none: "현재 플랜에 포함된 사용량이 없습니다.",
    trialUsage: "체험 사용량",
    weeklyUsage: "주간 사용량",
    onDemand: "추가 사용량"
  },
  onboarding: {
    next: "다음",
    back: "뒤로",
    meet: "Grok Bot을 만나 보세요",
    tools: "매일 무엇을 쓰나요?",
    searchTools: "도구 검색",
    search: "검색",
    computer: "Grok Bot은 자신만의 컴퓨터를 갖고 당신처럼 일합니다",
    jobs: "봇마다 일을 맡기세요"
  },
  shell: {
    setupComputer: "Grok Bot 컴퓨터를 준비하는 중",
    newChat: "새 채팅",
    noChatsYet: "아직 채팅이 없습니다",
    errorTitle: "문제가 발생했습니다",
    errorDetail: "화면을 그리는 동안 Grok Bot에 예기치 않은 오류가 났습니다. 다시 불러오면 대개 해결됩니다.",
    reload: "다시 불러오기",
    copyError: "오류 복사",
    copied: "복사됨"
  }
};

export const CATALOGS: Record<Locale, MessageTree> = {
  ko: KO,
  en: EN
};

export function collectKeys(tree: MessageTree, prefix = ""): string[] {
  const keys: string[] = [];
  for (const [name, value] of Object.entries(tree)) {
    const key = prefix.length === 0 ? name : `${prefix}.${name}`;
    if (typeof value === "string") keys.push(key);
    else keys.push(...collectKeys(value, key));
  }
  return keys;
}
