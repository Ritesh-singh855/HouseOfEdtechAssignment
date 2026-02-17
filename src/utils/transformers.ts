import type { Course, Instructor, RandomProduct, RandomUser } from "@/types";

const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];
const DURATIONS = ["2h 30m", "4h 15m", "6h 00m", "8h 45m", "12h 00m", "1h 45m"];
const CATEGORIES = [
  "Development",
  "Design",
  "Business",
  "Marketing",
  "Data Science",
  "Photography",
];

function seededItem<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

export function transformUserToInstructor(user: RandomUser, index: number): Instructor {
  return {
    id: user.id?.value || `instructor-${index}`,
    name: `${user.name.first} ${user.name.last}`,
    email: user.email,
    avatar: user.picture.large,
    location: `${user.location.city}, ${user.location.country}`,
    phone: user.phone,
  };
}

export function transformProductToCourse(
  product: RandomProduct,
  instructor: Instructor,
  index: number
): Course {
  return {
    id: String(product.id),
    title: product.title,
    description: product.description,
    price: product.price,
    category: product.category || seededItem(CATEGORIES, index),
    thumbnail: product.thumbnail,
    instructor,
    rating: product.rating,
    enrolledCount: (product.stock || 0) * 12 + index * 37,
    duration: seededItem(DURATIONS, index),
    level: seededItem(LEVELS, index),
    tags: product.tags || [product.category, "popular"],
  };
}
