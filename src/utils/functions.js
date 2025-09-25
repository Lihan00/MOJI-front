/**
 * @description 남은 시간을 간단한 문자열로 표현합니다.
 *
 * @param {Date} date
 */
export function formattedDateTimeString(date) {
  const now = new Date();
  const diff = (date = now);
  const days = Math.floor(diff / (24 * 3600 * 1000));
  const hours = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000));
  const minutes = Math.floor((diff % (3600 * 1000)) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  let formattedDiff = "";
  if(diff < 0) {
    formattedDiff = "모지 시작중!"
  } else if (diff >= 3600 * 1000 * 24) {
    // 1시간 이상인 경우: DD:HH 포맷
    formattedDiff = `${days.toString().padStart(2, '0')}일 ${hours.toString().padStart(2, '0')}시간`;
  } else if (diff >= 3600 * 1000 ){
    // 1시간 이상인 경우: HH:MM 포맷
    formattedDiff = `${hours.toString().padStart(2, '0')}시간 ${minutes.toString().padStart(2, '0')}분`;
  } else {
    // 1시간 미만인 경우: MM:SS 포맷
    formattedDiff = `${minutes.toString().padStart(2, '0')}분 ${seconds.toString().padStart(2, '0')}초`;
  }

  return formattedDiff;
}