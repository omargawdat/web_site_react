import { Metadata } from 'next';
import FavoritesClient from './FavoritesClient';

export const metadata: Metadata = {
  title: 'My Favorites - FOOD-MATIC',
  description: 'Your favorite products saved for later',
};

export default function FavoritesPage() {
  return <FavoritesClient />;
}
