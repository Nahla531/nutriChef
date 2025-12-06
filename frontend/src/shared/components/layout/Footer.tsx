import { UI_MESSAGES } from '@/shared/constants/messages'

export function Footer() {
  return (
    <footer className="bg-gray-100 border-t">
      <div className="max-w-7xl mx-auto px-4 py-4 text-center text-gray-600 text-sm">
        {UI_MESSAGES.copyright(new Date().getFullYear())}
      </div>
    </footer>
  )
}

