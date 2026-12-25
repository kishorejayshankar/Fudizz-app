export type FoodDNA = {
  spice: number; // 1 mild .. 5 extra hot
  textures: string[];
  cuisines: string[];
  diet: "Veg" | "Non-Veg" | "Both";
  adventurous: "Low" | "Medium" | "High";
  budget: string;
};

export type CurrentUser = {
  name: string;
  neighbourhood: string;
  dna: FoodDNA | null;
};

export type Author = {
  name: string;
  handle: string;
  tasteLine: string;
  color: string;
};

export type PostComment = {
  author: string;
  text: string;
};

export type DishPost = {
  id: string;
  type: "dish" | "question";
  author: Author;
  dish: string;
  place: string;
  neighbourhood: string;
  cuisine: string;
  community: string;
  timeLabel: string;
  emoji: string;
  tint: string;
  image?: string;
  spice: number; // 1..5
  textures: string[];
  flavours: string[];
  portion: string;
  price: string;
  liked: string;
  change: string;
  again: boolean;
  likes: number;
  comments: PostComment[];
  question?: string;
};

export type Community = {
  id: string;
  name: string;
  description: string;
  members: number;
  emoji: string;
  tint: string;
};

export type SaveStatus = "saved" | "tried" | "notforme";
