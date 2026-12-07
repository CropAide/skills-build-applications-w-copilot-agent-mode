import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Workout = { title: string; reason?: string };

const loadWorkouts = () => getJson<{ suggestions: Workout[] }>(
  `/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`,
);

export default function Workouts() {
  return (
    <CapabilityCard<Workout>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      load={loadWorkouts}
      collection="suggestions"
      emptyMessage="No workout suggestions yet."
      renderItem={(workout) => `${workout.title}${workout.reason ? ` — ${workout.reason}` : ''}`}
    />
  );
}
