<script setup lang="ts">
import { ref, nextTick } from 'vue' // <-- Make sure nextTick is imported

interface MessagesResponse {
  answer: string;
  question: string;
  success: boolean
}

interface Message {
  id: number;
  isByUser: boolean;
  text: string
}

const prompt = ref('')
const isLoading = ref(false)
const messages = ref<Message[]>([])
let nextId = 0

async function onSend() {
  if (!prompt.value.trim() || isLoading.value) return

  const userMessageText = prompt.value
  isLoading.value = true
  prompt.value = ''

  messages.value.push({
    id: nextId++,
    isByUser: true,
    text: userMessageText
  })
  await scrollToBottom()

  try {
    const response = await $fetch<MessagesResponse>('/api/ask', {
      method: 'POST',
      body: {
        "question": userMessageText
      },
    })

    messages.value.push({
      id: nextId++,
      isByUser: false,
      text: response.answer
    })
    await scrollToBottom()

  } catch (error) {
    console.log(error);
    messages.value.push({
      id: nextId++,
      isByUser: false,
      text: "Sorry, I ran into an error."
    })
    await scrollToBottom()
  } finally {
    isLoading.value = false
  }
}

async function scrollToBottom() {
  await nextTick()
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: 'smooth'
  });
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    onSend()
  }
}
</script>

<template>
  <UApp>
    <UContainer class="mt-40 flex flex-col justify-center items-center">
      <h1 class="text-4xl font-bold">Where should we begin?</h1>
      <p class="my-4">
        RAG for Knowledge-Intensive NLP Tasks
      </p>
      <div class="w-full max-w-3xl mx-auto p-4">

        <div class="rounded-3xl fixed w-full max-w-3xl bottom-5">
          <UTextarea v-model="prompt" autoresize :rows="1" :maxrows="6" placeholder="Ask anything..."
            class="w-full pr-12 transition-all duration-200" @keydown="handleKeydown" :ui="{
  base: 'px-4 py-3 rounded-3xl',
}" />
          <div class="absolute bottom-2 right-2">
            <UButton icon="i-lucide-send" class="rounded-full p-2 flex justify-center items-center cursor-pointer"
              size="xs" color="primary" :loading="isLoading" :disabled="!prompt.trim()" @click="onSend" />
          </div>
        </div>

        <Transition name="scale-transition">
          <div v-if="!messages.length" class="flex justify-between items-center">
            <div class="font-bold flex flex-col justify-center items-center">
              <img class="rounded-2xl saturate-50 mb-4" width="200" height="200" src="/images/alireza.jpg"
                alt="alireza">
              <p>Alireza Habibi</p>
            </div>
            <div class="font-bold flex flex-col justify-center items-center">
              <img class="rounded-2xl saturate-50 mb-4" width="200" height="200" src="/images/mohsen2.jpg" alt="mohsen">
              <p>Mohsen Piri</p>
            </div>
            <div class="font-bold flex flex-col justify-center items-center">
              <img class="rounded-2xl saturate-50 mb-4" width="200" height="200" src="/images/mohammadhossein.jpg"
                alt="mohammadhossein">
              <p>Mohammad Hossein Mehdikhani</p>
            </div>
          </div>
        </Transition>

        <TransitionGroup name="chat-message" tag="div" class="flex flex-col mt-4 mb-20 space-y-2">
          <div v-for="message in messages" :key="message.id"
            :class="[message.isByUser ? 'self-end rounded-tr-none bg-gray-800 text-white' : 'bg-blue-800 text-white rounded-bl-none']"
            class="px-3 py-2 w-fit max-w-[85%] rounded-2xl">
            {{ message.text }}
          </div>
        </TransitionGroup>

      </div>
    </UContainer>
  </UApp>
</template>

<style>
/* ... all your scale-transition and chat-message styles ... */
.scale-transition-enter-active,
.scale-transition-leave-active {
  transition: transform 0.5s ease-in-out, opacity 0.5s ease-in-out;
}

.scale-transition-enter-from,
.scale-transition-leave-to {
  transform: scale(0);
  opacity: 0;
}

.scale-transition-enter-to,
.scale-transition-leave-from {
  transform: scale(1);
  opacity: 1;
}

.chat-message-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.chat-message-enter-active {
  transition: all 0.4s ease-out;
}

.chat-message-move {
  transition: transform 0.4s ease;
}

.chat-message-leave-active {
  transition: all 0.3s ease;
  position: absolute;
}

.chat-message-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>