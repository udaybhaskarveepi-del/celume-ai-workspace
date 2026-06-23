import { ThemeProvider } from './context/ThemeContext'
import { SettingsProvider } from './context/SettingsContext'
import { ChatProvider } from './context/ChatContext'
import { PromptProvider } from './context/PromptContext'
import { AppRouter } from './router/AppRouter'

function App() {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <PromptProvider>
          <ChatProvider>
            <AppRouter />
          </ChatProvider>
        </PromptProvider>
      </SettingsProvider>
    </ThemeProvider>
  )
}

export default App
