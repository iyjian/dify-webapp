import type { NextRequest } from 'next/server'
import { ChatClient } from 'dify-client'
import { v4 } from 'uuid'
import { API_URL, APP_MAP, APP_INFO } from '@/config'

// const appMap: any = {
//   // 铰链四杆机构
//   'b159f968-c13b-4286-aad2-cb4ce65806ef': {
//     'apiKey': 'app-JVwSq8z3e5F3pGRIdA13RR4s'
//   },
//   // 机械传动认识
//   'b7349fcf-cda2-44a8-b94f-995e00390ebc': {
//     'apiKey': 'app-3ZeN9dsdMCf4vidEFWKEZLwM'
//   }
// }

export const getInfo = (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const APP_ID = searchParams.get('appId')

  const userPrefix = `user_${APP_ID}:`
  const sessionId = request.cookies.get('session_id')?.value || v4()

  const user = userPrefix + sessionId
  return {
    sessionId,
    user,
  }
}

export const setSession = (sessionId: string) => {
  if (APP_INFO.disable_session_same_site) { return { 'Set-Cookie': `session_id=${sessionId}; SameSite=None; Secure` } }

  return { 'Set-Cookie': `session_id=${sessionId}` }
}

export const getClient = (request: NextRequest) => {
  const { searchParams } = new URL(request.url)

  // 1. 先从 query 拿
  const appId = searchParams.get('appId')

  if (!appId) {
    console.error('appId is missing. request.url:', request.url)
    return
  }

  const API_KEY = APP_MAP[appId].apiKey

  console.log(`request.url: ${request.url} API_KEY: ${API_KEY}`)
  return new ChatClient(API_KEY, API_URL || undefined)
}
