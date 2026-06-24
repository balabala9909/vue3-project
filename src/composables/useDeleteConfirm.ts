import { ElMessage } from 'element-plus'

interface DeleteOptions {
  successMsg?: string
  errorMsg?: string
  onSuccess?: () => void
}

/**
 * Wraps a delete API call with success/error messaging.
 * Reduces the repetitive pattern of:
 *   result = await deleteApi(id)
 *   if (result.code == 200) { ElMessage success } else { ElMessage error }
 */
export async function handleDelete(
  deleteFn: () => Promise<any>,
  options: DeleteOptions = {},
) {
  const {
    successMsg = '删除成功',
    errorMsg = '删除失败',
    onSuccess,
  } = options

  const result = await deleteFn()
  if (result.code === 200) {
    ElMessage({ type: 'success', message: successMsg })
    onSuccess?.()
  } else {
    ElMessage({ type: 'error', message: errorMsg })
  }
}

interface SaveOptions {
  isUpdate: boolean
  successMsgUpdate?: string
  successMsgAdd?: string
  errorMsgUpdate?: string
  errorMsgAdd?: string
  onSuccess?: () => void
  onError?: () => void
}

/**
 * Wraps an add-or-update API call with success/error messaging.
 */
export async function handleSave(
  saveFn: () => Promise<any>,
  options: SaveOptions,
) {
  const {
    isUpdate,
    successMsgUpdate = '更新成功',
    successMsgAdd = '添加成功',
    errorMsgUpdate = '更新失败',
    errorMsgAdd = '添加失败',
    onSuccess,
    onError,
  } = options

  const result = await saveFn()
  if (result.code === 200) {
    ElMessage({
      type: 'success',
      message: isUpdate ? successMsgUpdate : successMsgAdd,
    })
    onSuccess?.()
  } else {
    ElMessage({
      type: 'error',
      message: isUpdate ? errorMsgUpdate : errorMsgAdd,
    })
    onError?.()
  }
}
