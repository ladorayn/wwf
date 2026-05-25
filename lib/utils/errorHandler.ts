/**
 * Format API error message with validation errors
 */
export function formatErrorMessage(error: any): string {
  const errorData = error.response?.data;
  let message = errorData?.message || 'Terjadi kesalahan. Silakan coba lagi.';

  // Check for validation errors
  if (errorData?.errors) {
    const validationErrors = Object.entries(errorData.errors)
      .map(([field, messages]: [string, any]) => {
        const fieldName = getFieldLabel(field);
        const errorMessages = Array.isArray(messages) ? messages.join(', ') : messages;
        return `${errorMessages}`;
      })
      .join('\n');

    message = `${message}\n\n${validationErrors}`;
  }

  return message;
}

/**
 * Get Indonesian label for field name
 */
function getFieldLabel(field: string): string {
  const fieldLabels: Record<string, string> = {
    email: 'Email',
    password: 'Password',
    password_confirmation: 'Konfirmasi Password',
    name: 'Nama',
    tps3r_name: 'Nama TPS3R',
    province_id: 'Provinsi',
    regency_id: 'Kabupaten/Kota',
    address: 'Alamat',
  };

  return fieldLabels[field] || field;
}
