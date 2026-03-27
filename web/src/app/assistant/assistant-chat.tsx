'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Bot, Send, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'

interface Conversation {
  id: string
  title: string
  updated_at: string
}

interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  created_at: string
}

export function AssistantChat({
  userId,
  conversations,
}: {
  userId: string
  conversations: Conversation[]
}) {
  const supabase = useMemo(() => createClient(), [])
  const [activeConvId, setActiveConvId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadConversation(convId: string) {
    setActiveConvId(convId)
    const { data } = await supabase
      .from('ai_messages')
      .select('*')
      .eq('conversation_id', convId)
      .order('created_at')
    setMessages((data as Message[]) ?? [])
  }

  async function createConversation() {
    const { data } = await supabase
      .from('ai_conversations')
      .insert({ user_id: userId, title: 'New Conversation' })
      .select('id')
      .single()
    if (data) {
      setActiveConvId(data.id)
      setMessages([])
    }
  }

  async function sendMessage() {
    if (!input.trim() || !activeConvId) return
    setLoading(true)

    // Save user message
    const { data: userMsg } = await supabase
      .from('ai_messages')
      .insert({
        conversation_id: activeConvId,
        role: 'user',
        content: input.trim(),
      })
      .select()
      .single()

    if (userMsg) {
      setMessages((prev) => [...prev, userMsg as Message])
    }
    setInput('')

    // Placeholder response (Edge Function integration in production)
    const { data: assistantMsg } = await supabase
      .from('ai_messages')
      .insert({
        conversation_id: activeConvId,
        role: 'assistant',
        content:
          'Wind Agent is not yet connected to an LLM provider. Configure the Edge Function with your API key to enable AI responses.',
      })
      .select()
      .single()

    if (assistantMsg) {
      setMessages((prev) => [...prev, assistantMsg as Message])
    }
    setLoading(false)
  }

  return (
    <div className="grid gap-4">
      {/* Conversation list */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button size="sm" variant="outline" onClick={createConversation}>
          <Plus className="size-4 mr-1" /> New Chat
        </Button>
        {conversations.map((conv) => (
          <Button
            key={conv.id}
            size="sm"
            variant={activeConvId === conv.id ? 'default' : 'ghost'}
            onClick={() => loadConversation(conv.id)}
            className="shrink-0"
          >
            {conv.title}
          </Button>
        ))}
      </div>

      {/* Messages */}
      <Card className="min-h-[50vh]">
        <CardContent className="p-4">
          {!activeConvId ? (
            <div className="flex flex-col items-center justify-center h-[50vh]">
              <Bot className="size-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Start a new conversation or select an existing one.
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[50vh] overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`rounded-lg px-3 py-2 max-w-[80%] text-sm ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Input */}
      {activeConvId && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage()
          }}
          className="flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Wind Agent..."
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !input.trim()}>
            <Send className="size-4" />
          </Button>
        </form>
      )}
    </div>
  )
}
