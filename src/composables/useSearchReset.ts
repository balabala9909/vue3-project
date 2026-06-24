import { ref } from 'vue'
import useLayOutSettingStore from '@/store/modules/setting'

/**
 * Composable for the repeated search + reset pattern.
 * Provides keyword ref, search handler, and reset handler.
 */
export function useSearchReset(fetchFn: () => void) {
  const keyword = ref<string>('')
  const settingStore = useLayOutSettingStore()

  const search = () => {
    fetchFn()
    keyword.value = ''
  }

  const reset = () => {
    settingStore.refresh = !settingStore.refresh
  }

  return {
    keyword,
    search,
    reset,
  }
}
