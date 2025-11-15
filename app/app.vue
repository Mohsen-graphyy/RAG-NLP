<script setup lang="ts">
const prompt = ref('')
const isLoading = ref(false)

async function onSend() {
  if (!prompt.value.trim() || isLoading.value) return

  isLoading.value = true
  // Simulate API call
  await new Promise(r => setTimeout(r, 1000))
  console.log('Sent:', prompt.value)

  prompt.value = ''
  isLoading.value = false
}

// Handle 'Enter' key manually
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
      <h1 class="text-4xl font-bold">What can I help with?</h1>
      <p class="my-4">
        RAG for Knowledge-Intensive NLP Tasks
      </p>
      <div class="w-full max-w-3xl mx-auto p-4">
        <div class="relative rounded-3xl">
          <UTextarea v-model="prompt" autoresize :rows="1" :maxrows="6" placeholder="Ask anything..."
            class="w-full pr-12 transition-all duration-200" @keydown="handleKeydown" :ui="{
              base: 'px-4 py-3 rounded-3xl',

            }" />

          <div class="absolute bottom-2 right-2">
            <UButton icon="i-lucide-send" class="rounded-full p-2 flex justify-center items-center cursor-pointer"
              size="xs" color="primary" :loading="isLoading" :disabled="!prompt.trim()" @click="onSend" />
          </div>
        </div>
      </div>
    </UContainer>
  </UApp>
</template>
