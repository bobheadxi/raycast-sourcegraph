/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Sourcegraph URL - Sourcegraph URL you want to connect to: visit https://workspaces.sourcegraph.com to get your own Sourcegraph subscription.

If you just want to use 'Search Public Code', you can enter an arbitrary value here. */
  "customInstance": string,
  /** Sourcegraph access token (optional) - If set, takes precedence over OAuth login. Available under 'Profile' -> 'Access token' in Sourcegraph. */
  "customInstanceToken"?: string,
  /** Sourcegraph connection proxy - Optional proxy to use when using a custom Sourcegraph connection - presently, only Unix domain sockets are supported. */
  "customInstanceProxy"?: string,
  /** Public code search access token (optional) - Configures 'Search Public Code' and 'Search Public Code History' - available under 'Profile' -> 'Access token' on Sourcegraph.com */
  "cloudToken"?: string,
  /** Additional features - Toggle the search pattern dropdown in the search command. */
  "featureSearchPatternDropdown": boolean,
  /** undefined - Telemetry is only reported to the connected Sourcegraph instance or workspace, but can be disabled with this toggle. */
  "featureDisableTelemetry": boolean
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `deepSearchInstance` command */
  export type DeepSearchInstance = ExtensionPreferences & {}
  /** Preferences accessible in the `deepSearchConversationsInstance` command */
  export type DeepSearchConversationsInstance = ExtensionPreferences & {}
  /** Preferences accessible in the `searchInstance` command */
  export type SearchInstance = ExtensionPreferences & {
  /** Default context - Default search context to set on all queries */
  "customInstanceDefaultContext"?: string
}
  /** Preferences accessible in the `searchHistoryInstance` command */
  export type SearchHistoryInstance = ExtensionPreferences & {}
  /** Preferences accessible in the `notificationsInstance` command */
  export type NotificationsInstance = ExtensionPreferences & {}
  /** Preferences accessible in the `notificationsMenuBarInstance` command */
  export type NotificationsMenuBarInstance = ExtensionPreferences & {
  /** Show - Which notifications to show. Only administrators get administrator notifications. */
  "notificationSource": "all" | "personal" | "site"
}
  /** Preferences accessible in the `manageBatchChangesInstance` command */
  export type ManageBatchChangesInstance = ExtensionPreferences & {}
  /** Preferences accessible in the `searchDotCom` command */
  export type SearchDotCom = ExtensionPreferences & {
  /** Default search context - Default search context to set on all queries */
  "cloudDefaultContext"?: string
}
  /** Preferences accessible in the `searchHistoryDotCom` command */
  export type SearchHistoryDotCom = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type Notifications = ExtensionPreferences & {
  /** Show - Which notifications to show. Only administrators get administrator notifications. */
  "notificationSource": "all" | "personal" | "site",
  /** Display - Show each notification's description after its title. */
  "showDescriptions": boolean,
  /** undefined - Show when each notification last occurred. */
  "showTimestamps": boolean
}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `deepSearchInstance` command */
  export type DeepSearchInstance = {}
  /** Arguments passed to the `deepSearchConversationsInstance` command */
  export type DeepSearchConversationsInstance = {}
  /** Arguments passed to the `searchInstance` command */
  export type SearchInstance = {}
  /** Arguments passed to the `searchHistoryInstance` command */
  export type SearchHistoryInstance = {}
  /** Arguments passed to the `notificationsInstance` command */
  export type NotificationsInstance = {}
  /** Arguments passed to the `notificationsMenuBarInstance` command */
  export type NotificationsMenuBarInstance = {}
  /** Arguments passed to the `manageBatchChangesInstance` command */
  export type ManageBatchChangesInstance = {}
  /** Arguments passed to the `searchDotCom` command */
  export type SearchDotCom = {}
  /** Arguments passed to the `searchHistoryDotCom` command */
  export type SearchHistoryDotCom = {}
}

