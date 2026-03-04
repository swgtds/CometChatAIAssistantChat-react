import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { CometChatUIKit, UIKitSettingsBuilder } from '@cometchat/chat-uikit-react'
import { COMETCHAT_CONSTANTS } from './AppConstants'

const uiKitSettingsBuilder = new UIKitSettingsBuilder()
  .setAppId(COMETCHAT_CONSTANTS.APP_ID)
  .setRegion(COMETCHAT_CONSTANTS.REGION)
  .setAuthKey(COMETCHAT_CONSTANTS.AUTH_KEY)
  .subscribePresenceForAllUsers()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const UIKitSettings = uiKitSettingsBuilder.build() as any

const UID = 'cometchat-uid-1' // Replace with your UID

const initPromise = CometChatUIKit.init(UIKitSettings)

if (initPromise) {
  initPromise
    .then(() => {
      console.log('CometChat UI Kit initialized successfully.')
      return CometChatUIKit.getLoggedinUser()
    })
    .then((user) => {
      if (!user) {
        return CometChatUIKit.login(UID)
      }
      return user
    })
    .then((user) => {
      console.log('Login Successful:', { user })
      createRoot(document.getElementById('root')!).render(
        <App />
      )
    })
    .catch((error) => {
      console.error('CometChat initialization or login failed:', error)
    })
}
