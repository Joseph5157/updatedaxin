export interface UserSession {
  id: string | null
  name: string | null
  email: string | null
  role: 'guest' | 'student' | 'faculty' | 'admin'
}

export const useUserStore = defineStore('user', () => {
  const session = ref<UserSession>({
    id: null,
    name: null,
    email: null,
    role: 'guest'
  })

  const isAuthenticated = computed(() => session.value.role !== 'guest')

  function setSession(nextSession: UserSession) {
    session.value = nextSession
  }

  function clearSession() {
    session.value = {
      id: null,
      name: null,
      email: null,
      role: 'guest'
    }
  }

  return { session, isAuthenticated, setSession, clearSession }
})
