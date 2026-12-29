<template>
  <div class="w-full max-w-sm mx-auto text-center flex flex-col items-stretch">
    <div class="mb-8">
      <div class="w-20 h-20 mx-auto mb-4">
        <img src="/logo.svg" alt="" class="w-20 h-20">
      </div>
      <h1 class="text-2xl font-semibold text-foreground">OneMemoria</h1>
      <p class="text-secondary mt-2 text-sm">Enter OTP to Continue</p>
    </div>

    <div class="md:block hidden">
      <AuthPinInput
        ref="pinInputRef"
        v-model="code"
        autocomplete="one-time-code"
        :disabled="loading || cooldown > 0"
        :input-class="{
          'border-danger animate-shake': shake,
          'border-warning opacity-60': cooldown > 0 && !shake,
          'border-border focus:border-primary focus:ring-3 focus:ring-primary/25': !shake && cooldown === 0,
          'cursor-not-allowed': loading || cooldown > 0,
        }"
        @input="onInput"
      />
    </div>

    <div class="md:hidden">
      <div
        class="w-full max-w-[240px] mx-auto mb-8 flex items-center justify-center gap-3"
        role="img"
        :aria-label="`${code.length} of ${OTP_LENGTH} digits entered`"
        :class="{
          'animate-shake': shake,
          'opacity-60': cooldown > 0 && !shake,
        }"
      >
        <span
          v-for="idx in OTP_LENGTH"
          :key="idx"
          class="w-[1rem] h-[1rem] rounded-full border-2"
          :class="idx <= code.length ? 'bg-primary border-primary' : 'border-border'"
        />
      </div>

      <div class="w-full max-w-[320px] mx-auto">
        <AuthPinPad
          :disabled="loading || cooldown > 0"
          @press="onPadPress"
        />
      </div>
    </div>

    <!-- Cooldown / error (reserve space to avoid layout shift); announced to screen readers -->
    <div class="mt-8 min-h-[44px]" role="alert">
      <div v-if="cooldown > 0" class="flex flex-col items-center gap-1">
        <p class="flex items-center gap-1.5 text-warning text-sm font-medium"><UiIcon name="warning" class="w-4 h-4" />Too Many Wrong Attempts</p>
        <p class="text-secondary text-sm">Try Again in <span class="font-bold text-warning">{{ cooldown }}s</span></p>
      </div>
      <div v-else-if="error">
        <p class="flex items-center justify-center gap-1.5 text-danger text-sm"><UiIcon name="warning" class="w-4 h-4" />{{ error }}</p>
        <p v-if="attemptsLeft !== null" class="text-secondary text-xs mt-1">
          {{ attemptsLeft }} attempt{{ attemptsLeft !== 1 ? 's' : '' }} left before cooldown
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { login } = useAuth()
const OTP_LENGTH = CONSTRAINTS.OTP_LENGTH
const SHAKE_DURATION_MS = 600

const code = ref('')
const error = ref('')
const loading = ref(false)
const shake = ref(false)
const attemptsLeft = ref<number | null>(null)
const pinInputRef = ref<{ focus: () => void }>()

const { secondsLeft: cooldown, start: startCountdown } = useCountdown(() => {
  nextTick(() => pinInputRef.value?.focus())
})

const startCooldown = (seconds: number) => {
  attemptsLeft.value = null
  startCountdown(seconds)
}

const onInput = async () => {
  if (cooldown.value > 0) return
  code.value = code.value.replace(/\D/g, '').slice(0, OTP_LENGTH)
  error.value = ''

  await submitIfComplete()
}

const submitIfComplete = async () => {
  if (code.value.length !== OTP_LENGTH) return
  loading.value = true
  try {
    await login(code.value)
    attemptsLeft.value = null
  } catch (e) {
    const status = getErrorStatus(e)
    const data = getErrorData<{ secondsLeft: number; attemptsLeft: number }>(e)

    if (status === 429) {
      code.value = ''
      startCooldown(data.secondsLeft ?? 60)
    } else if (status === 404) {
      error.value = 'OTP Not Configured'
    } else {
      error.value = 'Wrong OTP. Try Again.'
      attemptsLeft.value = data.attemptsLeft ?? null
      shake.value = true
      setTimeout(() => {
        shake.value = false
        code.value = ''
        pinInputRef.value?.focus()
      }, SHAKE_DURATION_MS)
    }
  } finally {
    loading.value = false
  }
}

const onPadPress = async (key: string) => {
  if (cooldown.value > 0 || loading.value) return
  error.value = ''
  if (key === 'backspace') {
    code.value = code.value.slice(0, -1)
    return
  }
  if (!/^\d$/.test(key)) return
  if (code.value.length >= OTP_LENGTH) return
  code.value += key
  await submitIfComplete()
}
</script>
