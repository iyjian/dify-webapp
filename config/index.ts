import type { AppInfo } from '@/types/app'
export const APP_ID = `${process.env.NEXT_PUBLIC_APP_ID}`
export const API_KEY = `${process.env.NEXT_PUBLIC_APP_KEY}`

export const API_URL = `${process.env.NEXT_PUBLIC_API_URL}`

export const APP_INFO: AppInfo = {
  title: '人工智能基础-AI助学智能体',
  description: 'AI教学智能助手，帮助你了解人工智能基础。',
  copyright: '上海信息技术学校',
  privacy_policy: '',
  default_language: 'zh-Hans',
  disable_session_same_site: false, // set it to true if you want to embed the chatbot in an iframe
}

export const APP_MAP: any = {
  // 铰链四杆机构
  'b159f968-c13b-4286-aad2-cb4ce65806ef': {
    apiKey: 'app-JVwSq8z3e5F3pGRIdA13RR4s',
    APP_INFO: {
      title: '机械基础-铰链四杆机构',
      description: 'AI教学智能助手，帮助你了解机械基础知识。',
      copyright: '工业技术',
      privacy_policy: '',
      default_language: 'zh-Hans',
      disable_session_same_site: false, // set it to true if you want to embed the chatbot in an iframe
    },
  },
  // 机械传动认识
  'b7349fcf-cda2-44a8-b94f-995e00390ebc': {
    apiKey: 'app-3ZeN9dsdMCf4vidEFWKEZLwM',
    APP_INFO: {
      title: '机械基础-机械传动认识',
      description: 'AI教学智能助手，帮助你了解机械基础知识。',
      copyright: '工业技术',
      privacy_policy: '',
      default_language: 'zh-Hans',
      disable_session_same_site: false, // set it to true if you want to embed the chatbot in an iframe
    },
  },
  //
  '94b58787-df77-40b7-9003-cfb00bda40c7': {
    apiKey: 'app-iKYAiAoi9dV9oBmsSSy1DhuQ',
    APP_INFO: {
      title: '人工智能基础-AI助学智能体',
      description: 'AI教学智能助手，帮助你了解人工智能基础',
      copyright: '上海信息技术学校',
      privacy_policy: '',
      default_language: 'zh-Hans',
      disable_session_same_site: false, // set it to true if you want to embed the chatbot in an iframe
    },
  },
}

export const isShowPrompt = false
export const promptTemplate = 'I want you to act as a javascript console.'

export const API_PREFIX = '/api'

export const LOCALE_COOKIE_NAME = 'locale'

export const DEFAULT_VALUE_MAX_LEN = 48
