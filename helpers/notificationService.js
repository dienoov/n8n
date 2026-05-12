/**
 * ----------------------------------------------------------------
 * 🔔 Firebase Notification Topics Available in The Entire System
 * ----------------------------------------------------------------
 * - global-mobile        → Broadcast to all mobile devices
 * 
 * Add new topics below following the naming convention:
 * - lowercase & use hyphens only
 * ----------------------------------------------------------------
 */

import admin from "./firebase.js"

/**
 * Send Firebase Topic Notification
 *
 * @param {String} topic  - The topic name (example: "global-mobile")
 * @param {String} title  - Notification title
 * @param {String} body   - Notification body
 * @param {Object} data   - Additional payload (Map<String, String>)
 */
export async function sendTopicNotification({ topic, title, body, data = {} }) {
  const message = {
    topic,
    notification: {
      title,
      body,
    },
    data: {
      ...data,
      title,
      body,
    },
    android: {
      priority: "high",
    },
    apns: {
      payload: {
        aps: {
          contentAvailable: true,
        },
      },
    },
  }

  try {
    const response = await admin.messaging().send(message)
    console.log("FCM topic notification sent:", response)
    return response
  } catch (err) {
    console.error("FCM send error:", err)
    throw err
  }
}