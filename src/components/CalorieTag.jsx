export default function CalorieTag({ level }) {
  return <span className={`calorie-tag calorie-tag--${level}`}>热量{level}</span>;
}
