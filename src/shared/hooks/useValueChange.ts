import { useCallback, useState, ChangeEvent } from 'react';

/**
 * Input, Textarea 등에서 값 변경 시 내부 상태를 업데이트하고,
 * 리셋 시 내부 상태를 초기화하는 훅
 */
export const useValueChange = (
  value: string,
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void,
  onReset?: () => void
) => {
  const safeValue = value ?? '';
  const [internalValue, setInternalValue] = useState(safeValue);
  const [prevValue, setPrevValue] = useState(value);

  // 렌더링 중 상태 조정 (useEffect 대신)
  if (value !== prevValue) {
    setPrevValue(value);
    setInternalValue(safeValue);
  }

  const handleReset = useCallback(() => {
    setInternalValue('');

    // onReset 함수가 있으면 우선 사용 (react-hook-form)
    if (onReset) {
      onReset();
    } else if (onChange) {
      // React의 SyntheticEvent 형태로 이벤트 객체 생성
      const syntheticResetEvent = {
        target: { value: '' },
        currentTarget: { value: '' },
      } as ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
      onChange(syntheticResetEvent);
    }
  }, [onReset, onChange]);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setInternalValue(e.target.value);
      if (onChange) {
        onChange(e);
      }
    },
    [onChange]
  );

  return {
    internalValue,
    handleReset,
    handleChange,
  };
};
