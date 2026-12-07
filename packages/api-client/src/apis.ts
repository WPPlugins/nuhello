import type {
  IAuthSession,
  IDisconnectExtensionPayload,
  IDisconnectShopifyPayload,
  IOrganizationSummary,
  IRevokeResult,
  ISetShopifyActiveChatbotPayload,
  IShopifyActiveChatbot,
  IValidateExtensionSessionPayload,
  IRecordShopifyInstallPayload,
  IResumeShopifySessionPayload,
  IShopifyInstallRecord,
  IValidateSessionPayload,
} from '@plugins/types/auth'
import type {
  IBrandHealthFix,
  IBrandHealthFixPayload,
  IBrandHealthIssueList,
  IBrandHealthOverview,
  IBrandHealthSummary,
} from '@plugins/types/brand-health'
import type {
  ICreateShopifyChatbotPayload,
  ICreatedChatbot,
  IChatbotDetail,
  IChatbotEmbed,
  IChatbotSummary,
  IShopifyWidgetVisibility,
  ISetShopifyWidgetVisibilityPayload,
  IExtensionChatbot,
  IUpdateChatbotSettingsPayload,
  IWordpressChatbot,
} from '@plugins/types/chatbot'
import type {
  IGetInboxConversationPayload,
  IInboxConversation,
  IInboxPage,
  IInboxReplyResult,
  IListInboxPayload,
  IReplyToInboxConversationPayload,
} from '@plugins/types/inbox'
import type {
  IRevokeStoreAccessPayload,
  IStoreAccessState,
  ISyncStoreAccessPayload,
  IUpdateSetupStepPayload,
} from '@plugins/types/store-access'
import type {
  IConfirmShopifyChargeRequest,
  ICurrentPlan,
  ICustomerPlan,
  ICustomerSubscription,
  IUsageSummaryItem,
  IShopifyChargeResult,
  IShopifyBillingScopeRequest,
  IShopifyConfirmResult,
  IStartShopifyChargeRequest,
} from '@plugins/types/monetization'
import type { IConversationsReport, ITicketsReport, ITrafficReport } from '@plugins/types/reports'
import type {
  IHomeBrandHealth,
  IHomeConversations,
  IHomeCustomers,
  IHomeInbox,
  IHomeSentiment,
  IHomeUptime,
} from '@plugins/types/home-analytics'
import type {
  IListTicketsPayload,
  IReplyToTicketPayload,
  ITicketCounts,
  ITicketList,
  ITicketPressure,
  ITicketThread,
  IUpdateTicketLabelPayload,
} from '@plugins/types/ticket'
import { TicketSurface } from '@plugins/types/ticket.enums'
import type { IVocOverview, IVocSummary, IVocTheme } from '@plugins/types/voc'

import { apiInstance, unwrapEnvelope } from './axios'

async function get<TResult>(url: string) {
  const response = await apiInstance.get(url)
  return unwrapEnvelope<TResult>(response.data)
}

function getHomeAnalyticsCard<TResult>(
  platform: 'shopify' | 'wordpress',
  botId: string,
  card: string,
) {
  return get<TResult>(`/${platform}/home-analytics/${botId}/${card}`)
}

interface IPostRequestPayload {
  url: string
  body: unknown
}

interface IPatchRequestPayload {
  url: string
  body: unknown
}

interface IPutRequestPayload {
  url: string
  body: unknown
}

async function post<TResult>(payload: IPostRequestPayload) {
  const response = await apiInstance.post(payload.url, payload.body)
  return unwrapEnvelope<TResult>(response.data)
}

async function patch<TResult>(payload: IPatchRequestPayload) {
  const response = await apiInstance.patch(payload.url, payload.body)
  return unwrapEnvelope<TResult>(response.data)
}

async function put<TResult>(payload: IPutRequestPayload) {
  const response = await apiInstance.put(payload.url, payload.body)
  return unwrapEnvelope<TResult>(response.data)
}

function ticketListQuery(payload: IListTicketsPayload) {
  const params = new URLSearchParams()
  if (payload.state !== undefined) params.set('state', payload.state)
  if (payload.isStarredOnly) params.set('starred', 'true')
  if (payload.searchTerm !== undefined && payload.searchTerm !== '') {
    params.set('searchTerm', payload.searchTerm)
  }
  if (payload.page !== undefined) params.set('page', String(payload.page))
  if (payload.take !== undefined) params.set('take', String(payload.take))
  return params.toString()
}

function inboxListQuery(payload: IListInboxPayload) {
  const params = new URLSearchParams()
  if (payload.queue !== undefined) params.set('queue', payload.queue)
  if (payload.search !== undefined && payload.search !== '') params.set('search', payload.search)
  if (payload.page !== undefined) params.set('page', String(payload.page))
  if (payload.take !== undefined) params.set('take', String(payload.take))
  return params.toString()
}

function ticketRoutes(surface: TicketSurface) {
  const base = `/${surface}/tickets`
  return {
    pressure: (botId: string) => get<ITicketPressure>(`${base}/summary/${botId}`),
    list: (payload: IListTicketsPayload) =>
      get<ITicketList>(`${base}/list/${payload.botId}?${ticketListQuery(payload)}`),
    counts: (botId: string) => get<ITicketCounts>(`${base}/counts/${botId}`),
    thread: (ticketId: string) => get<ITicketThread>(`${base}/thread/${ticketId}`),
    updateLabel: (payload: IUpdateTicketLabelPayload) =>
      patch<unknown>({
        url: `${base}/${payload.ticketId}/label`,
        body: {
          label: payload.label,
          value: payload.value,
        },
      }),
    reply: (payload: IReplyToTicketPayload) =>
      post<unknown>({
        url: `${base}/${payload.ticketId}/reply`,
        body: {
          botId: payload.botId,
          email: payload.email,
          subject: payload.subject,
          body: payload.body,
        },
      }),
  }
}

function inboxRoutes(surface: TicketSurface) {
  const base = `/${surface}/message-desk/inbox`
  return {
    list: (payload: IListInboxPayload) =>
      get<IInboxPage>(`${base}/${payload.botId}?${inboxListQuery(payload)}`),
    conversation: (payload: IGetInboxConversationPayload) =>
      get<IInboxConversation>(`${base}/${payload.botId}/conversations/${payload.conversationId}`),
    reply: (payload: IReplyToInboxConversationPayload) =>
      post<IInboxReplyResult>({
        url: `${base}/${payload.botId}/conversations/${payload.conversationId}/reply`,
        body: { text: payload.text },
      }),
  }
}

const extensionTickets = ticketRoutes(TicketSurface.BrowserExtension)
const shopifyTickets = ticketRoutes(TicketSurface.Shopify)
const wordpressTickets = ticketRoutes(TicketSurface.Wordpress)
const extensionInbox = inboxRoutes(TicketSurface.BrowserExtension)
const shopifyInbox = inboxRoutes(TicketSurface.Shopify)
const wordpressInbox = inboxRoutes(TicketSurface.Wordpress)

export const ApiServices = {
  validateShopifySession: (payload: IValidateSessionPayload) =>
    post<IAuthSession>({ url: '/shopify-plugin/validate-session', body: payload }),
  recordShopifyInstall: (payload: IRecordShopifyInstallPayload) =>
    post<IShopifyInstallRecord>({ url: '/shopify-plugin/install', body: payload }),
  resumeShopifySession: (payload: IResumeShopifySessionPayload) =>
    post<IAuthSession>({ url: '/shopify-plugin/session', body: payload }),
  disconnectShopify: (payload: IDisconnectShopifyPayload) =>
    post<IRevokeResult>({ url: '/shopify-plugin/disconnect', body: payload }),
  syncShopifyStoreAccess: (payload: ISyncStoreAccessPayload) =>
    post<IStoreAccessState>({ url: '/shopify-plugin/store-access', body: payload }),
  getShopifyStoreAccess: (shopDomain: string) =>
    get<IStoreAccessState>(`/shopify-plugin/store-access/${encodeURIComponent(shopDomain)}`),
  revokeShopifyStoreAccess: (payload: IRevokeStoreAccessPayload) =>
    post<IStoreAccessState>({ url: '/shopify-plugin/store-access/revoke', body: payload }),
  updateShopifySetupStep: (payload: IUpdateSetupStepPayload) =>
    post<IStoreAccessState>({ url: '/shopify-plugin/store-access/setup-step', body: payload }),
  validateExtensionSession: (payload: IValidateExtensionSessionPayload) =>
    post<IAuthSession>({ url: '/browser-extension/validate-session', body: payload }),
  disconnectExtension: (payload: IDisconnectExtensionPayload) =>
    post<IRevokeResult>({ url: '/browser-extension/disconnect', body: payload }),
  listOrganizations: () => get<IOrganizationSummary[]>('/customer/organizations/my'),
  listChatbots: (organizationId: string) =>
    get<IChatbotSummary[]>(`/customer/chatbots/org/${organizationId}`),
  listOwnedChatbots: () => get<IWordpressChatbot[]>('/wordpress/chatbots/my'),
  listShopifyOwnedChatbots: () => get<IWordpressChatbot[]>('/shopify/chatbots/my'),
  createShopifyChatbot: (payload: ICreateShopifyChatbotPayload) =>
    post<ICreatedChatbot>({ url: '/shopify/chatbots', body: payload }),
  getShopifyActiveChatbot: (shopDomain: string) =>
    get<IShopifyActiveChatbot>(`/shopify/connection/${encodeURIComponent(shopDomain)}`),
  setShopifyActiveChatbot: (payload: ISetShopifyActiveChatbotPayload) =>
    put<IShopifyActiveChatbot>({ url: '/shopify/connection/chatbot', body: payload }),
  listExtensionChatbots: () => get<IExtensionChatbot[]>('/browser-extension/chatbots/my'),
  getChatbotEmbed: (botId: string) => get<IChatbotEmbed>(`/wordpress/chatbots/${botId}/embed`),
  getShopifyChatbotEmbed: (botId: string) => get<IChatbotEmbed>(`/shopify/chatbots/${botId}/embed`),
  getShopifyWidgetVisibility: (shopDomain: string) =>
    get<IShopifyWidgetVisibility>(
      `/shopify/storefront-widget?shopDomain=${encodeURIComponent(shopDomain)}`,
    ),
  setShopifyWidgetVisibility: (payload: ISetShopifyWidgetVisibilityPayload) =>
    put<IShopifyWidgetVisibility>({ url: '/shopify/storefront-widget', body: payload }),
  getChatbot: (botId: string) => get<IChatbotDetail>(`/customer/chatbots/my/${botId}`),
  updateChatbotSettings: (payload: IUpdateChatbotSettingsPayload) =>
    put<IChatbotDetail>({
      url: `/customer/chatbots/wordpress-plugin/chat-settings/${payload.botId}`,
      body: payload.settings,
    }),
  getBrandHealthOverview: (botId: string) =>
    get<IBrandHealthOverview>(`/customer/brand-health/overview/${botId}`),
  getBrandHealthIssues: (botId: string) =>
    get<IBrandHealthIssueList>(`/customer/brand-health/issues/${botId}`),
  getBrandHealthFix: (payload: IBrandHealthFixPayload) =>
    get<IBrandHealthFix>(`/customer/brand-health/issues/${payload.botId}/${payload.issueId}/fix`),
  runBrandHealthAudit: (botId: string) =>
    post<unknown>({ url: `/customer/brand-health/audit/${botId}`, body: {} }),
  getExtensionBrandHealth: (botId: string) =>
    get<IBrandHealthSummary>(`/browser-extension/brand-health/summary/${botId}`),
  getWordpressBrandHealth: (botId: string) =>
    get<IBrandHealthSummary>(`/wordpress/brand-health/summary/${botId}`),
  getShopifyBrandHealth: (botId: string) =>
    get<IBrandHealthSummary>(`/shopify/brand-health/summary/${botId}`),
  getVocOverview: (botId: string) => get<IVocOverview>(`/customer/voc/insights/${botId}/overview`),
  getVocThemes: (botId: string) => get<IVocTheme[]>(`/customer/voc/insights/${botId}/themes`),
  getExtensionVoc: (botId: string) => get<IVocSummary>(`/browser-extension/voc/summary/${botId}`),
  getExtensionTicketPressure: extensionTickets.pressure,
  listExtensionInbox: (payload: IListInboxPayload) => extensionInbox.list(payload),
  getExtensionInboxConversation: (payload: IGetInboxConversationPayload) =>
    extensionInbox.conversation(payload),
  replyToExtensionInboxConversation: (payload: IReplyToInboxConversationPayload) =>
    extensionInbox.reply(payload),
  getExtensionTicketCounts: extensionTickets.counts,
  getExtensionTicket: extensionTickets.thread,
  updateExtensionTicketLabel: extensionTickets.updateLabel,
  replyToExtensionTicket: extensionTickets.reply,
  getShopifyTicketPressure: shopifyTickets.pressure,
  listShopifyTickets: shopifyTickets.list,
  getShopifyTicketCounts: shopifyTickets.counts,
  getShopifyTicket: shopifyTickets.thread,
  updateShopifyTicketLabel: shopifyTickets.updateLabel,
  replyToShopifyTicket: shopifyTickets.reply,
  listShopifyInbox: shopifyInbox.list,
  getShopifyInboxConversation: shopifyInbox.conversation,
  replyToShopifyInboxConversation: shopifyInbox.reply,
  getWordpressTicketPressure: wordpressTickets.pressure,
  listWordpressTickets: wordpressTickets.list,
  getWordpressTicketCounts: wordpressTickets.counts,
  getWordpressTicket: wordpressTickets.thread,
  updateWordpressTicketLabel: wordpressTickets.updateLabel,
  replyToWordpressTicket: wordpressTickets.reply,
  listWordpressInbox: wordpressInbox.list,
  getWordpressInboxConversation: wordpressInbox.conversation,
  replyToWordpressInboxConversation: wordpressInbox.reply,
  getTicketsReport: (botId: string) => get<ITicketsReport>(`/wordpress/reports/${botId}/tickets`),
  getShopifyTicketsReport: (botId: string) =>
    get<ITicketsReport>(`/shopify/reports/${botId}/tickets`),
  getTrafficReport: (botId: string) => get<ITrafficReport>(`/wordpress/reports/${botId}/traffic`),
  getShopifyTrafficReport: (botId: string) =>
    get<ITrafficReport>(`/shopify/reports/${botId}/traffic`),
  startShopifyCharge: (payload: IStartShopifyChargeRequest) =>
    post<IShopifyChargeResult>({ url: '/shopify/monetization/charge', body: payload }),
  confirmShopifyCharge: (payload: IConfirmShopifyChargeRequest) =>
    post<IShopifyConfirmResult>({ url: '/shopify/monetization/charge/confirm', body: payload }),
  resumeShopifyCharge: (payload: IShopifyBillingScopeRequest) =>
    post<IShopifyChargeResult>({ url: '/shopify/monetization/charge/resume', body: payload }),
  releaseShopifyCharge: (payload: IShopifyBillingScopeRequest) =>
    post<ICurrentPlan>({ url: '/shopify/monetization/charge/release', body: payload }),
  getCustomerSubscription: () =>
    get<ICustomerSubscription | null>('/customer/monetization/subscription'),
  getCustomerPlans: (surface?: string) =>
    get<ICustomerPlan[]>(
      surface === undefined
        ? '/customer/monetization/plans'
        : `/customer/monetization/plans?surface=${surface}`,
    ),
  getCustomerUsage: () => get<IUsageSummaryItem[]>('/customer/monetization/usage'),
  getConversationsReport: (botId: string) =>
    get<IConversationsReport>(`/wordpress/reports/${botId}/conversations`),
  getShopifyConversationsReport: (botId: string) =>
    get<IConversationsReport>(`/shopify/reports/${botId}/conversations`),
  getShopifyHomeConversations: (botId: string) =>
    getHomeAnalyticsCard<IHomeConversations>('shopify', botId, 'conversations'),
  getShopifyHomeCustomers: (botId: string) =>
    getHomeAnalyticsCard<IHomeCustomers>('shopify', botId, 'customers'),
  getShopifyHomeSentiment: (botId: string) =>
    getHomeAnalyticsCard<IHomeSentiment>('shopify', botId, 'sentiment'),
  getShopifyHomeInbox: (botId: string) =>
    getHomeAnalyticsCard<IHomeInbox>('shopify', botId, 'inbox'),
  getShopifyHomeUptime: (botId: string) =>
    getHomeAnalyticsCard<IHomeUptime>('shopify', botId, 'uptime'),
  getShopifyHomeBrandHealth: (botId: string) =>
    getHomeAnalyticsCard<IHomeBrandHealth>('shopify', botId, 'brand-health'),
  getWordpressHomeConversations: (botId: string) =>
    getHomeAnalyticsCard<IHomeConversations>('wordpress', botId, 'conversations'),
  getWordpressHomeCustomers: (botId: string) =>
    getHomeAnalyticsCard<IHomeCustomers>('wordpress', botId, 'customers'),
  getWordpressHomeSentiment: (botId: string) =>
    getHomeAnalyticsCard<IHomeSentiment>('wordpress', botId, 'sentiment'),
  getWordpressHomeInbox: (botId: string) =>
    getHomeAnalyticsCard<IHomeInbox>('wordpress', botId, 'inbox'),
  getWordpressHomeUptime: (botId: string) =>
    getHomeAnalyticsCard<IHomeUptime>('wordpress', botId, 'uptime'),
  getWordpressHomeBrandHealth: (botId: string) =>
    getHomeAnalyticsCard<IHomeBrandHealth>('wordpress', botId, 'brand-health'),
}
