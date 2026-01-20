import { useState } from 'react';
import { FormCreaBookingDTO } from './FormCreaBookingDTO';

interface UseFormCreaBookingReturn {
  form: FormCreaBookingDTO;
  setForm: (form: FormCreaBookingDTO) => void;
  creating: boolean;
  handleSubmit: (onSubmit: (dto: FormCreaBookingDTO) => Promise<any>, onSuccess?: (created: any) => void) => Promise<void>;
  reset: () => void;
}

function useFormCreaBooking(initial?: Partial<FormCreaBookingDTO>): UseFormCreaBookingReturn {
  const [form, setFormState] = useState<FormCreaBookingDTO>({
    user: initial?.user ?? '',
    room: initial?.room ?? '',
    dateTime: initial?.dateTime ?? new Date().toISOString(),
  });
  const [creating, setCreating] = useState(false);

  const setForm = (formValue: FormCreaBookingDTO) => setFormState(formValue);

  async function handleSubmit(onSubmit: (dto: FormCreaBookingDTO) => Promise<any>, onSuccess?: (created: any) => void) {
    setCreating(true);
    try {
      const res = await onSubmit(form);
      onSuccess?.(res);
    } finally {
      setCreating(false);
    }
  }

  function reset() {
    setFormState({
      user: initial?.user ?? '',
      room: initial?.room ?? '',
      dateTime: initial?.dateTime ?? new Date().toISOString(),
    });
  }

  return { form, setForm, creating, handleSubmit, reset };
}

export { UseFormCreaBookingReturn, useFormCreaBooking };
