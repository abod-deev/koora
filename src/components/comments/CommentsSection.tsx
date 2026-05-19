import { useState, useEffect } from 'react';
import { CommentItem } from './CommentItem';
import { Send, AlertCircle } from 'lucide-react';

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Comment {
  id: string;
  content: string;
  user: User;
  createdAt: string;
  likes: number;
  isLikedByMe: boolean;
  replies: Comment[];
  isReported?: boolean;
}

const CURRENT_USER: User = {
  id: 'current-user',
  name: 'صالح (أنت)',
  avatar: 'https://i.pravatar.cc/150?u=current',
};

const INITIAL_COMMENTS: Comment[] = [
  {
    id: '1',
    content: 'مباراة ممتازة وأداء رائع من الفريقين! أتمنى أن يستمر هذا المستوى حتى نهاية الموسم.',
    user: { id: 'u1', name: 'أحمد محمود', avatar: 'https://i.pravatar.cc/150?u=1' },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likes: 12,
    isLikedByMe: false,
    replies: [
      {
        id: '1-1',
        content: 'بالتأكيد، خاصة الشوط الثاني كان فيه الكثير من التشويق.',
        user: { id: 'u2', name: 'سالم الدوسري', avatar: 'https://i.pravatar.cc/150?u=2' },
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.5).toISOString(),
        likes: 3,
        isLikedByMe: true,
        replies: []
      }
    ]
  },
  {
    id: '2',
    content: 'أعتقد أن التكتيك الذي اتبعه المدرب كان خاطئاً منذ البداية.',
    user: { id: 'u3', name: 'خالد عبدالله', avatar: 'https://i.pravatar.cc/150?u=3' },
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    likes: 5,
    isLikedByMe: false,
    replies: []
  }
];

interface CommentsSectionProps {
  itemId: string; // The ID of the news or match
}

export function CommentsSection({ itemId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Anti-spam configuration
  const MAX_COMMENT_LENGTH = 500;
  const MIN_COMMENT_LENGTH = 3;
  
  const handleAddComment = () => {
    if (newComment.trim().length < MIN_COMMENT_LENGTH) {
      setError('التعليق قصير جداً');
      return;
    }
    if (newComment.length > MAX_COMMENT_LENGTH) {
      setError(`التعليق طويل جداً (الحد الأقصى ${MAX_COMMENT_LENGTH} حرف)`);
      return;
    }

    // Basic anti-spam check (e.g., repeated characters)
    if (/(.)\1{4,}/.test(newComment)) {
       setError('التعليق يبدو كرسائل مزعجة (Spam)');
       return;
    }

    setIsSubmitting(true);
    setError(null);

    // Simulate network request
    setTimeout(() => {
      const newCommentObj: Comment = {
        id: Math.random().toString(36).substr(2, 9),
        content: newComment.trim(),
        user: CURRENT_USER,
        createdAt: new Date().toISOString(),
        likes: 0,
        isLikedByMe: false,
        replies: []
      };
      
      setComments(prev => [newCommentObj, ...prev]);
      setNewComment('');
      setIsSubmitting(false);
    }, 600);
  };

  const handleReply = (content: string, parentId: string) => {
    if (content.trim().length < MIN_COMMENT_LENGTH) return;
    
    const newReply: Comment = {
        id: Math.random().toString(36).substr(2, 9),
        content: content.trim(),
        user: CURRENT_USER,
        createdAt: new Date().toISOString(),
        likes: 0,
        isLikedByMe: false,
        replies: []
    };

    setComments(prev => 
      prev.map(comment => {
        if (comment.id === parentId) {
          return { ...comment, replies: [...comment.replies, newReply] };
        }
        return comment;
      })
    );
  };

  const handleToggleLike = (commentId: string, isReply: boolean, parentId?: string) => {
    setComments(prev => {
      const newComments = [...prev];
      if (isReply && parentId) {
        const parent = newComments.find(c => c.id === parentId);
        if (parent) {
          const reply = parent.replies.find(r => r.id === commentId);
          if (reply) {
            reply.isLikedByMe = !reply.isLikedByMe;
            reply.likes += reply.isLikedByMe ? 1 : -1;
          }
        }
      } else {
        const comment = newComments.find(c => c.id === commentId);
        if (comment) {
          comment.isLikedByMe = !comment.isLikedByMe;
          comment.likes += comment.isLikedByMe ? 1 : -1;
        }
      }
      return newComments;
    });
  };

  const handleReport = (commentId: string, isReply: boolean, parentId?: string) => {
    setComments(prev => {
      const newComments = [...prev];
      if (isReply && parentId) {
        const parent = newComments.find(c => c.id === parentId);
        if (parent) {
          const reply = parent.replies.find(r => r.id === commentId);
          if (reply) reply.isReported = true;
        }
      } else {
        const comment = newComments.find(c => c.id === commentId);
        if (comment) comment.isReported = true;
      }
      return newComments;
    });
  };

  return (
    <section className="mt-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h3 className="mb-6 text-2xl font-black">التعليقات ({comments.reduce((acc, c) => acc + 1 + c.replies.length, 0)})</h3>
      
      {/* Input Area */}
      <div className="mb-8 flex gap-4">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-100">
          <img src={CURRENT_USER.avatar} alt="You" className="h-full w-full object-cover" />
        </div>
        <div className="flex-1">
          <textarea
            value={newComment}
            onChange={(e) => {
              setNewComment(e.target.value);
              if (error) setError(null);
            }}
            placeholder="أضف تعليقاً..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none transition-colors focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 focus:dark:bg-slate-950"
            rows={3}
            maxLength={MAX_COMMENT_LENGTH}
          />
          {error && (
            <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-500">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              {newComment.length}/{MAX_COMMENT_LENGTH}
            </span>
            <button
              onClick={handleAddComment}
              disabled={isSubmitting || newComment.trim().length === 0}
              className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'جاري الإرسال...' : 'إرسال'}
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map(comment => (
          <CommentItem 
            key={comment.id} 
            comment={comment}
            currentUser={CURRENT_USER}
            onReply={(content) => handleReply(content, comment.id)}
            onLike={(id) => handleToggleLike(id, false)}
            onReplyLike={(replyId) => handleToggleLike(replyId, true, comment.id)}
            onReport={(id) => handleReport(id, false)}
            onReplyReport={(replyId) => handleReport(replyId, true, comment.id)}
          />
        ))}

        {comments.length === 0 && (
          <div className="py-8 text-center text-slate-500">
            لا توجد تعليقات بعد. كن أول من يعلق!
          </div>
        )}
      </div>
    </section>
  );
}
