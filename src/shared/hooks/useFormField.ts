import { useCallback } from 'react';
import {
  Path,
  PathValue,
  UseFormClearErrors,
  UseFormSetValue,
} from 'react-hook-form';

interface UseFormFieldProps<T extends Record<string, unknown>> {
  setValue: UseFormSetValue<T>;
  clearErrors: UseFormClearErrors<T>;
}

export const useFormField = <T extends Record<string, unknown>>({
  setValue,
  clearErrors,
}: UseFormFieldProps<T>) => {
  const handleValueSet = useCallback(
    (inputName: Path<T>, value: unknown) => {
      setValue(inputName, value as PathValue<T, Path<T>>, {
        shouldValidate: true,
        shouldTouch: true,
        shouldDirty: true,
      });
    },
    [setValue]
  );

  const handleValueReset = useCallback(
    (inputName: Path<T>) => {
      setValue(inputName, '' as PathValue<T, Path<T>>, {
        shouldValidate: true,
        shouldTouch: true,
      });
      clearErrors(inputName);
    },
    [setValue, clearErrors]
  );

  return {
    handleValueSet,
    handleValueReset,
  };
};
