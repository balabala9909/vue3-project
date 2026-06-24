/**
 * Creates a minimum-length validator for Element Plus form rules.
 */
export function createMinLengthValidator(minLength: number, message: string) {
  return (_rule: any, value: any, callback: any) => {
    if (value.trim().length >= minLength) {
      callback()
    } else {
      callback(new Error(message))
    }
  }
}

/**
 * Creates a required (non-empty) validator for Element Plus form rules.
 */
export function createRequiredValidator(message: string) {
  return (_rule: any, value: any, callback: any) => {
    if (value) {
      callback()
    } else {
      callback(new Error(message))
    }
  }
}
