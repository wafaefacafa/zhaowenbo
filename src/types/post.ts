// EXPORTS: IPost, IComment, PostCategory

export type PostCategory = '攻略' | '测评' | '结伴' | '问答';

export interface IComment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface IPost {
  id: string;
  title: string;
  content: string;
  category: PostCategory;
  author: string;
  avatar: string;
  coverImage: string;
  tags: string[];
  likes: number;
  comments: IComment[];
  favorites: number;
  createdAt: string;
  isLiked?: boolean;
  isFavorited?: boolean;
}
