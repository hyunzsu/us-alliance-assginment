/**
 * 날짜를 "yy.MM.dd" + "HH:mm" 형식으로 포맷 (목록용 - 두 줄)
 */
export const formatDateForList = (dateString?: string): { date: string; time: string } | null => {
  if (!dateString) return null;
  const d = new Date(dateString);
  const yy = String(d.getFullYear()).slice(-2);
  const MM = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const HH = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');

  return {
    date: `${yy}.${MM}.${dd}`,
    time: `${HH}:${mm}`,
  };
};

/**
 * 날짜를 "2025. 12. 20." 형식으로 포맷 (단일 줄)
 */
export const formatDate = (dateString?: string): string => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

/**
 * 날짜+시간을 "2025. 12. 20. 14:30" 형식으로 포맷 (테이블용)
 */
export const formatDateWithTime = (dateString?: string): string => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * 날짜+시간을 "2025년 12월 20일 14:30" 형식으로 포맷 (상세용)
 */
export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}년 ${month}월 ${day}일 ${hours}:${minutes}`;
};

/**
 * 날짜+시간을 "2025년 12월 20일 14시 30분" 형식으로 포맷 (예약 발행용)
 */
export const formatScheduledDateTime = (date: string, time: string): string => {
  if (!date || !time) return '';

  const [year, month, day] = date.split('-');
  const [hour, minute] = time.split(':');

  return `${year}년 ${month}월 ${day}일 ${hour}시 ${minute}분`;
};

/**
 * 날짜+시간을 "2024.03.11 14:43" 형식으로 포맷 (알람 목록용)
 */
export const formatDateTimeForAlarm = (dateString?: string): string => {
  if (!dateString) return '-';
  const d = new Date(dateString);
  const yyyy = d.getFullYear();
  const MM = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const HH = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');

  return `${yyyy}.${MM}.${dd} ${HH}:${mm}`;
};
