import { HomeExperience } from '@/components/HomeExperience';
import { getAssets, getStories } from '@/lib/data-store';

export default async function Home() {
  const [assets, stories] = await Promise.all([getAssets(), getStories()]);
  return <HomeExperience initialAssets={assets} initialStories={stories} />;
}
